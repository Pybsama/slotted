import { describe, expect, it, vi } from 'vitest';

import { createWheelColumn } from './wheel-column';
import type { WheelColumnState } from './wheel-column';

const MINUTES = Array.from({ length: 60 }, (_, minute) => String(minute).padStart(2, '0'));

function column(state: Partial<WheelColumnState> = {}) {
  const element = document.createElement('div');
  const onCentered = vi.fn();
  const onChoose = vi.fn();
  const handle = createWheelColumn(element, { onCentered, onChoose });
  const full: WheelColumnState = {
    disabled: MINUTES.map(() => false),
    index: 0,
    inert: false,
    labels: MINUTES,
    loop: false,
    pageStep: 5,
    perspective: false,
    ...state,
  };
  handle.update(full);

  return { full, handle, onCentered, onChoose };
}

const key = (name: string, timeStamp = 0) => ({
  altKey: false,
  ctrlKey: false,
  key: name,
  metaKey: false,
  preventDefault: vi.fn(),
  timeStamp,
});

describe('createWheelColumn', () => {
  it('places a looping column on the middle copy of its option at the first update', () => {
    const { onCentered } = column({ index: 5, loop: true });

    expect(onCentered).toHaveBeenLastCalledWith(125);
  });

  it('leaves a column under a drag where it is when the binding renders again', () => {
    const element = document.createElement('div');
    for (const label of MINUTES) {
      const option = document.createElement('div');
      option.dataset['part'] = 'option';
      option.textContent = label;
      Object.defineProperty(option, 'offsetHeight', { value: 40 });
      element.append(option);
    }
    const onCentered = vi.fn();
    const handle = createWheelColumn(element, { onCentered, onChoose: vi.fn() });
    const state: WheelColumnState = {
      disabled: MINUTES.map(() => false),
      index: 5,
      inert: false,
      labels: MINUTES,
      loop: false,
      pageStep: 5,
      perspective: false,
    };
    handle.update(state);

    element.scrollTop = 8 * 40;
    element.dispatchEvent(new Event('scroll'));
    handle.update({ ...state, labels: [...MINUTES] });

    expect(onCentered).toHaveBeenLastCalledWith(8);
    expect(element.scrollTop).toBe(320);
  });

  it('takes its row again once a column drawn while hidden gets a size', () => {
    let notify = () => undefined as void;
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          notify = callback;
        }

        observe() {}

        disconnect() {}
      },
    );
    const element = document.createElement('div');
    let height = 0;
    for (const label of MINUTES) {
      const option = document.createElement('div');
      option.dataset['part'] = 'option';
      option.textContent = label;
      Object.defineProperty(option, 'offsetHeight', { get: () => height });
      element.append(option);
    }
    const handle = createWheelColumn(element, { onCentered: vi.fn(), onChoose: vi.fn() });
    handle.update({
      disabled: MINUTES.map(() => false),
      index: 14,
      inert: false,
      labels: MINUTES,
      loop: false,
      pageStep: 5,
      perspective: false,
    });
    expect(element.scrollTop).toBe(0);

    height = 40;
    notify();

    expect(element.scrollTop).toBe(14 * 40);
    vi.unstubAllGlobals();
  });

  it('moves to a value set from outside', () => {
    const { full, handle, onCentered } = column({ index: 5 });

    handle.update({ ...full, index: 30 });

    expect(onCentered).toHaveBeenLastCalledWith(30);
  });

  it('commits a key at once, travelling forward over the wrap', () => {
    const { handle, onCentered, onChoose } = column({ index: 59, loop: true });

    const event = key('ArrowDown');
    handle.keydown(event);

    expect(event.preventDefault).toHaveBeenCalled();
    expect(onChoose).toHaveBeenLastCalledWith(0, 'keyboard', event);
    expect(onCentered).toHaveBeenLastCalledWith(180);
  });

  it('reaches 14 from the digits typed in one breath', () => {
    const { full, handle, onChoose } = column();

    handle.keydown(key('1', 1000));
    handle.update({ ...full, index: 1 });
    handle.keydown(key('4', 1200));

    expect(onChoose).toHaveBeenLastCalledWith(14, 'keyboard', expect.anything());
  });

  it('ignores keys and presses while inert, and a press on a disabled option', () => {
    const disabled = MINUTES.map((_, at) => at === 3);
    const { handle, onChoose } = column({ disabled });

    handle.press(3, null);
    handle.update({
      disabled,
      index: 0,
      inert: true,
      labels: MINUTES,
      loop: false,
      pageStep: 5,
      perspective: false,
    });
    handle.keydown(key('ArrowDown'));
    handle.press(4, null);

    expect(onChoose).not.toHaveBeenCalled();
  });
});
