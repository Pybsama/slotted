import type { ChangeReason } from '../state';
import { createScrollSettle } from './settle';
import {
  LOOP_COPIES,
  middleRow,
  nearestEnabled,
  optionOf,
  TYPEAHEAD_WINDOW,
  typeaheadOption,
  wheelIndex,
  wheelKeyOption,
  wheelOffset,
  wheelTravel,
} from './wheel';

/** What a column holds now, handed in again after each render of the binding. */
export interface WheelColumnState {
  /** The option the column holds. */
  readonly index: number;
  readonly labels: readonly string[];
  /** One entry per option: drawn and skipped. */
  readonly disabled: readonly boolean[];
  readonly loop: boolean;
  readonly pageStep: number;
  /** The whole column answers nothing. */
  readonly inert: boolean;
  readonly perspective: boolean;
}

export interface WheelColumnOptions {
  /** The drawn row on the center line changed, while moving or at rest. */
  readonly onCentered: (row: number) => void;
  /** A scroll settled, a key or a press reached another option. */
  readonly onChoose: (option: number, reason: ChangeReason, source: unknown) => void;
}

/** The fields of a keydown the column reads: a DOM event and a React event both carry them. */
export interface WheelKeyEvent {
  readonly key: string;
  readonly timeStamp: number;
  readonly altKey: boolean;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
  preventDefault(): void;
}

export interface WheelColumnHandle {
  /** Takes the state of the render; the first call, and a value set from outside, place the column without motion. */
  update(state: WheelColumnState): void;
  keydown(event: WheelKeyEvent): void;
  /** A press on a drawn row. */
  press(row: number, source: unknown): void;
  destroy(): void;
}

const DIRECTION: Record<string, number> = { ArrowDown: 1, ArrowUp: -1, PageDown: 1, PageUp: -1 };

/**
 * The motion of one wheel column over its scroll container: where it rests,
 * which row is on the center line while it moves, what a settled scroll
 * commits, and what a key, typed characters or a press reach. Rows are
 * counted in the drawn list, which holds five copies of the options in a
 * looping column. The binding draws the rows and marks the centered one.
 */
export function createWheelColumn(
  element: HTMLElement,
  options: WheelColumnOptions,
): WheelColumnHandle {
  let state: WheelColumnState | null = null;
  let centered = -1;
  /* The row a smooth scroll this column started is travelling to. */
  let target: number | null = null;
  let typed = { at: -Infinity, text: '' };

  const count = () => state?.labels.length ?? 0;
  const disabledAt = (option: number) => state?.disabled[option] === true;

  const onScroll = () => {
    center(wheelIndex(element.scrollTop, itemSize(element)));
    if (state?.perspective === true) paint(element);
  };
  element.addEventListener('scroll', onScroll, { passive: true });
  const settle = createScrollSettle(element, settled);
  /* A column drawn while hidden measured rows of 0: it takes its row again once it has a size. */
  let size = itemSize(element);
  const resize =
    typeof ResizeObserver === 'function'
      ? new ResizeObserver(() => {
          const next = itemSize(element);
          if (next === size) return;

          size = next;
          if (state !== null && target === null && next > 0) {
            place(middleRow(state.index, count(), state.loop), false);
          }
        })
      : null;
  resize?.observe(element);

  function center(row: number) {
    if (row === centered) return;

    centered = row;
    options.onCentered(row);
  }

  /** Scrolls a row onto the center line, smoothly unless motion is reduced or `smooth` is false. */
  function place(row: number, smooth: boolean) {
    target = smooth ? row : null;
    center(row);
    const top = wheelOffset(row, itemSize(element));
    const behavior = smooth && !reducedMotion() ? 'smooth' : 'instant';
    if (typeof element.scrollTo === 'function') element.scrollTo({ behavior, top });
    else element.scrollTop = top;
  }

  /** A scroll came to rest: skip a disabled option, return a loop to its middle copy, commit. */
  function settled() {
    if (state === null) return;

    target = null;
    const { index, loop } = state;
    const row = wheelIndex(element.scrollTop, itemSize(element));
    const option = optionOf(row, count());
    const enabled = nearestEnabled(option, count(), loop, disabledAt);
    if (enabled === null) return;

    if (enabled !== option) {
      place(row + wheelTravel(option, enabled, count(), loop, 0), true);
      return;
    }

    const middle = middleRow(option, count(), loop);
    if (loop && row !== middle) place(middle, false);
    if (option !== index) options.onChoose(option, 'pointer', element);
  }

  /** Moves to an option the way a key travels, and commits it at once. */
  function go(option: number, direction: number, source: unknown) {
    if (state === null) return;

    const { index, loop } = state;
    const drawn = loop ? count() * LOOP_COPIES : count();
    const from = target ?? centered;
    let row = loop
      ? from + wheelTravel(optionOf(from, count()), option, count(), true, direction)
      : option;
    if (row < 0 || row >= drawn) row = middleRow(option, count(), loop);

    place(row, true);
    if (option !== index) options.onChoose(option, 'keyboard', source);
  }

  /** The option a key reaches: a spinbutton key, or printable characters typed in one breath. */
  function keyOption(event: WheelKeyEvent, current: WheelColumnState): number | null | undefined {
    const printable = event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;
    if (!printable) {
      return wheelKeyOption({
        count: count(),
        current: current.index,
        disabled: disabledAt,
        key: event.key,
        loop: current.loop,
        pageStep: current.pageStep,
      });
    }

    const fresh = event.timeStamp - typed.at > TYPEAHEAD_WINDOW;
    const text = (fresh ? '' : typed.text) + event.key;
    typed = { at: event.timeStamp, text };

    return (
      typeaheadOption(text, current.labels, current.index, disabledAt) ??
      typeaheadOption(event.key, current.labels, current.index, disabledAt)
    );
  }

  return {
    update(next) {
      const before = state;
      state = next;
      const resting = target ?? wheelIndex(element.scrollTop, itemSize(element));
      /* Only a change of what is held moves the column: a render in the middle of a drag must not. */
      const moved =
        before === null ||
        before.loop !== next.loop ||
        before.labels.length !== next.labels.length ||
        (before.index !== next.index && optionOf(resting, count()) !== next.index);
      if (moved) place(middleRow(next.index, count(), next.loop), false);
      if (next.perspective) paint(element);
    },

    keydown(event) {
      if (state === null || state.inert) return;

      const option = keyOption(event, state);
      if (option === undefined) return;

      event.preventDefault();
      if (option !== null) go(option, DIRECTION[event.key] ?? 0, event);
    },

    press(row, source) {
      if (state === null) return;

      const option = optionOf(row, count());
      if (state.inert || disabledAt(option)) return;

      place(row, true);
      if (option !== state.index) options.onChoose(option, 'pointer', source);
    },

    destroy() {
      resize?.disconnect();
      element.removeEventListener('scroll', onScroll);
      settle.destroy();
    },
  };
}

/** The height of one row, read from the first option: the stylesheet owns it. */
function itemSize(element: HTMLElement): number {
  return element.querySelector<HTMLElement>('[data-part="option"]')?.offsetHeight ?? 0;
}

function reducedMotion(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Writes each row's distance from the center line, in rows, for the drum's turn. */
function paint(element: HTMLElement) {
  const size = itemSize(element);
  if (size === 0) return;

  const position = element.scrollTop / size;
  const rows = element.querySelectorAll<HTMLElement>(':scope > [data-part="option"]');
  const from = Math.max(0, Math.floor(position) - 4);
  const to = Math.min(rows.length, Math.ceil(position) + 5);
  for (let row = from; row < to; row += 1) {
    rows[row]?.style.setProperty('--_distance', String(row - position));
  }
}
