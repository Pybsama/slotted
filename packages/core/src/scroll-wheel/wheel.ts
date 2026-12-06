/**
 * The arithmetic of a scroll wheel column: which option sits on the center
 * line, where an option scrolls to, how a looping column stays in its middle
 * copy, which option a key or typed characters reach. None of it touches the
 * DOM.
 */

/** How many copies of its options a looping column draws: a fling never reaches an end. */
export const LOOP_COPIES = 5;

/** How long typed characters keep adding to one search, in milliseconds. */
export const TYPEAHEAD_WINDOW = 800;

/** The option on the center line for a scroll offset: offsets snap to whole rows. */
export function wheelIndex(scrollTop: number, itemSize: number): number {
  if (itemSize <= 0) return 0;

  return Math.round(scrollTop / itemSize);
}

/** The scroll offset that puts a drawn row on the center line. */
export function wheelOffset(row: number, itemSize: number): number {
  return row * itemSize;
}

/** The option a drawn row stands for: the row itself, or its place in its copy. */
export function optionOf(row: number, count: number): number {
  if (count === 0) return 0;

  return ((row % count) + count) % count;
}

/** The drawn row of an option in the middle copy, where a looping column rests. */
export function middleRow(option: number, count: number, loop: boolean): number {
  return loop ? Math.floor(LOOP_COPIES / 2) * count + option : option;
}

/**
 * The option `delta` rows away, over the disabled ones in the direction of
 * travel. A looping column wraps; another stops at its last enabled option.
 * `null` when every option is disabled.
 */
export function stepOption(
  from: number,
  delta: number,
  count: number,
  loop: boolean,
  disabled: (option: number) => boolean,
): number | null {
  if (count === 0) return null;

  const direction = delta < 0 ? -1 : 1;
  let target = from + delta;
  if (!loop) target = Math.min(count - 1, Math.max(0, target));

  for (let tried = 0; tried < count; tried += 1) {
    const option = optionOf(target, count);
    if (!disabled(option)) return option;

    target += direction;
    if (!loop && (target < 0 || target >= count)) break;
  }

  return nearestEnabled(optionOf(from + delta, count), count, loop, disabled);
}

/** The enabled option nearest to one, looking both ways; `null` when none is enabled. */
export function nearestEnabled(
  option: number,
  count: number,
  loop: boolean,
  disabled: (option: number) => boolean,
): number | null {
  for (let distance = 0; distance < count; distance += 1) {
    for (const candidate of [option + distance, option - distance]) {
      const inside = loop || (candidate >= 0 && candidate < count);
      if (inside && !disabled(optionOf(candidate, count))) return optionOf(candidate, count);
    }
  }

  return null;
}

/**
 * The option typed characters name: the first enabled one whose label starts
 * with them, a leading zero not counted, so "4" reaches "04" and "1", "4"
 * reach "14". The search starts after the current option, so the same letter
 * typed again moves to the next match.
 */
export function typeaheadOption(
  typed: string,
  labels: readonly string[],
  current: number,
  disabled: (option: number) => boolean,
): number | null {
  const query = typed.toLocaleLowerCase();
  if (query === '') return null;

  const matches = (label: string) => {
    const text = label.toLocaleLowerCase();

    return text.startsWith(query) || text.replace(/^0+(?=.)/, '').startsWith(query);
  };
  const count = labels.length;
  const start = typed.length > 1 ? current : current + 1;

  for (let offset = 0; offset < count; offset += 1) {
    const option = optionOf(start + offset, count);
    if (!disabled(option) && matches(labels[option] ?? '')) return option;
  }

  return null;
}

/** How far a row's center is from the center line, in rows: the angle of a 3D wheel. */
export function rowDistance(rowCenter: number, viewCenter: number, itemSize: number): number {
  if (itemSize <= 0) return 0;

  return (rowCenter - viewCenter) / itemSize;
}

export interface WheelKeyInput {
  readonly key: string;
  readonly current: number;
  readonly count: number;
  readonly loop: boolean;
  readonly pageStep: number;
  readonly disabled: (option: number) => boolean;
}

/**
 * The option a spinbutton key reaches: the arrows step one, the page keys
 * `pageStep`, Home and End the first and last enabled option. `undefined`
 * for a key the column does not answer.
 */
export function wheelKeyOption(input: WheelKeyInput): number | null | undefined {
  const { count, current, disabled, key, loop, pageStep } = input;
  const steps: Record<string, number> = {
    ArrowDown: 1,
    ArrowUp: -1,
    PageDown: pageStep,
    PageUp: -pageStep,
  };
  const delta = steps[key];
  if (delta !== undefined) return stepOption(current, delta, count, loop, disabled);

  if (key === 'Home') return nearestEnabled(0, count, false, disabled);
  if (key === 'End') return nearestEnabled(count - 1, count, false, disabled);

  return undefined;
}

/**
 * The rows from one option to another, the way a column travels: forward for
 * a forward key, back for a backward one, and the short way for a jump.
 */
export function wheelTravel(
  from: number,
  to: number,
  count: number,
  loop: boolean,
  direction: number,
): number {
  const delta = to - from;
  if (!loop || count === 0) return delta;

  if (direction > 0) return delta < 0 ? delta + count : delta;
  if (direction < 0) return delta > 0 ? delta - count : delta;

  const wrapped = delta > count / 2 ? delta - count : delta;

  return wrapped < -count / 2 ? wrapped + count : wrapped;
}
