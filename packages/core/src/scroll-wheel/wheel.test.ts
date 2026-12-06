import { describe, expect, it, vi } from 'vitest';

import { createScrollSettle, SETTLE_FALLBACK } from './settle';
import {
  middleRow,
  nearestEnabled,
  optionOf,
  rowDistance,
  stepOption,
  typeaheadOption,
  wheelIndex,
  wheelKeyOption,
  wheelTravel,
} from './wheel';

const none = () => false;
const MINUTES = Array.from({ length: 60 }, (_, minute) => String(minute).padStart(2, '0'));

describe('rows and options', () => {
  it('snaps an offset to the nearest row', () => {
    expect(wheelIndex(53, 36)).toBe(1);
    expect(wheelIndex(55, 36)).toBe(2);
  });

  it('keeps a looping column in its middle copy', () => {
    expect(middleRow(5, 60, true)).toBe(125);
    expect(middleRow(5, 60, false)).toBe(5);
    expect(optionOf(-1, 60)).toBe(59);
    expect(optionOf(185, 60)).toBe(5);
  });
});

describe('stepOption', () => {
  const evenRefused = (option: number) => option % 2 === 0;

  it('steps over disabled options in the direction of travel', () => {
    expect(stepOption(3, 1, 10, false, evenRefused)).toBe(5);
    expect(stepOption(3, -1, 10, false, evenRefused)).toBe(1);
  });

  it('wraps a looping column and stops another at its end', () => {
    expect(stepOption(59, 1, 60, true, none)).toBe(0);
    expect(stepOption(59, 1, 60, false, none)).toBe(59);
    expect(stepOption(2, -5, 60, false, none)).toBe(0);
  });

  it('answers null when every option is disabled', () => {
    expect(stepOption(0, 1, 3, true, () => true)).toBeNull();
    expect(nearestEnabled(1, 3, false, () => true)).toBeNull();
  });
});

describe('typeaheadOption', () => {
  it('reaches a minute by its digits, a leading zero not counted', () => {
    expect(typeaheadOption('4', MINUTES, 0, none)).toBe(4);
    expect(typeaheadOption('14', MINUTES, 1, none)).toBe(14);
  });

  it('moves to the next match when the same letter is typed again', () => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June'];

    expect(typeaheadOption('j', months, 0, none)).toBe(5);
    expect(typeaheadOption('m', months, 2, none)).toBe(4);
  });
});

describe('wheelKeyOption', () => {
  const base = { count: 60, current: 10, disabled: none, loop: false, pageStep: 5 };

  it('answers the arrows, the page keys, Home and End', () => {
    expect(wheelKeyOption({ ...base, key: 'ArrowDown' })).toBe(11);
    expect(wheelKeyOption({ ...base, key: 'PageUp' })).toBe(5);
    expect(wheelKeyOption({ ...base, key: 'Home', disabled: (option) => option === 0 })).toBe(1);
    expect(wheelKeyOption({ ...base, key: 'End' })).toBe(59);
    expect(wheelKeyOption({ ...base, key: 'Tab' })).toBeUndefined();
  });
});

describe('wheelTravel', () => {
  it('travels forward over the wrap for a forward key and the short way for a jump', () => {
    expect(wheelTravel(59, 0, 60, true, 1)).toBe(1);
    expect(wheelTravel(0, 59, 60, true, -1)).toBe(-1);
    expect(wheelTravel(2, 58, 60, true, 0)).toBe(-4);
    expect(wheelTravel(59, 0, 60, false, 1)).toBe(-59);
  });
});

describe('rowDistance', () => {
  it('measures a row against the center line in rows', () => {
    expect(rowDistance(144, 108, 36)).toBe(1);
  });
});

describe('createScrollSettle', () => {
  it('settles after a quiet time where scrollend is missing', () => {
    vi.useFakeTimers();
    const listeners = new Map<string, () => void>();
    const element = {
      addEventListener: (type: string, listener: () => void) => listeners.set(type, listener),
      removeEventListener: (type: string) => listeners.delete(type),
    } as unknown as HTMLElement;
    const onSettle = vi.fn();

    const handle = createScrollSettle(element, onSettle);
    listeners.get('scroll')?.();
    vi.advanceTimersByTime(SETTLE_FALLBACK - 1);
    listeners.get('scroll')?.();
    vi.advanceTimersByTime(SETTLE_FALLBACK);

    expect(onSettle).toHaveBeenCalledTimes(1);
    handle.destroy();
    expect(listeners.size).toBe(0);
    vi.useRealTimers();
  });

  it('does not settle while a finger rests on the column, and settles after the lift', () => {
    vi.useFakeTimers();
    const listeners = new Map<string, () => void>();
    const element = {
      addEventListener: (type: string, listener: () => void) => listeners.set(type, listener),
      removeEventListener: (type: string) => listeners.delete(type),
    } as unknown as HTMLElement;
    const onSettle = vi.fn();

    createScrollSettle(element, onSettle);
    listeners.get('touchstart')?.();
    listeners.get('scroll')?.();
    vi.advanceTimersByTime(SETTLE_FALLBACK * 5);

    expect(onSettle).not.toHaveBeenCalled();
    listeners.get('touchend')?.();
    vi.advanceTimersByTime(SETTLE_FALLBACK);
    expect(onSettle).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});
