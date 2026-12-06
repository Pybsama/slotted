import { plainDate } from '@slotted/core/date';
import { describe, expect, it } from 'vitest';

import { periodKey, periodStateOf, snapToPeriods, viewWithin } from './calendar-periods';

const SUNDAY = { firstDay: 0, minimalDays: 1 };

describe('calendar periods', () => {
  it('never draws a view below the grid a choice is made in', () => {
    expect(viewWithin('day', 'quarter')).toBe('quarter');
    expect(viewWithin('month', 'quarter')).toBe('quarter');
    expect(viewWithin('quarter', 'day')).toBe('month');
    expect(viewWithin('year', 'month')).toBe('year');
  });

  it('widens a value to whole periods', () => {
    expect(snapToPeriods(plainDate(2026, 12, 3), 'week', SUNDAY)).toEqual(plainDate(2026, 11, 29));
    expect(
      snapToPeriods(
        { start: plainDate(2026, 8, 9), end: plainDate(2027, 2, 2) },
        'quarter',
        SUNDAY,
      ),
    ).toEqual({ start: plainDate(2026, 7, 1), end: plainDate(2027, 3, 31) });
  });

  it('places a period in a run', () => {
    const run = { start: plainDate(2026, 1, 1), end: plainDate(2026, 12, 31) };

    expect(periodStateOf(plainDate(2026, 1, 1), run, 'quarter', SUNDAY)).toBe('start');
    expect(periodStateOf(plainDate(2026, 4, 1), run, 'quarter', SUNDAY)).toBe('inside');
    expect(periodStateOf(plainDate(2026, 10, 1), run, 'quarter', SUNDAY)).toBe('end');
    expect(periodStateOf(plainDate(2027, 1, 1), run, 'quarter', SUNDAY)).toBeNull();
  });

  it('walks quarters two to a row and years three to a row', () => {
    const options = { forward: 'ArrowRight', backward: 'ArrowLeft', page: [2016, 2027] };

    expect(
      periodKey('quarter', { ...options, key: 'ArrowDown', focused: plainDate(2026, 10, 1) }),
    ).toEqual({
      move: plainDate(2027, 4, 1),
    });
    expect(
      periodKey('year', { ...options, key: 'ArrowUp', focused: plainDate(2026, 1, 1) }),
    ).toEqual({
      move: plainDate(2023, 1, 1),
    });
    expect(periodKey('year', { ...options, key: 'Enter', focused: plainDate(2026, 1, 1) })).toEqual(
      {
        choose: true,
      },
    );
  });
});
