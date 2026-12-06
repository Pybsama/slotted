import { plainDate } from '@slotted/core/date';
import { describe, expect, it } from 'vitest';

import { periodSpan, snapToPeriods } from './calendar-period-span';

const SUNDAY = { firstDay: 0, minimalDays: 1 };

describe('periodSpan', () => {
  it('finds the first and last day of the week, month, quarter and year of a date', () => {
    const day = plainDate(2026, 12, 3);

    expect(periodSpan(day, 'week', SUNDAY)).toEqual({
      start: plainDate(2026, 11, 29),
      end: plainDate(2026, 12, 5),
    });
    expect(periodSpan(day, 'month', SUNDAY)).toEqual({
      start: plainDate(2026, 12, 1),
      end: plainDate(2026, 12, 31),
    });
    expect(periodSpan(day, 'quarter', SUNDAY)).toEqual({
      start: plainDate(2026, 10, 1),
      end: plainDate(2026, 12, 31),
    });
    expect(periodSpan(day, 'year', SUNDAY)).toEqual({
      start: plainDate(2026, 1, 1),
      end: plainDate(2026, 12, 31),
    });
  });
});

describe('snapToPeriods', () => {
  it('widens a run to whole quarters and a date to its quarter’s first day', () => {
    const run = { start: plainDate(2026, 5, 9), end: plainDate(2026, 8, 2) };

    expect(snapToPeriods(run, 'quarter', SUNDAY)).toEqual({
      start: plainDate(2026, 4, 1),
      end: plainDate(2026, 9, 30),
    });
    expect(snapToPeriods({ start: plainDate(2026, 5, 9), end: null }, 'quarter', SUNDAY)).toEqual({
      start: plainDate(2026, 4, 1),
      end: null,
    });
    expect(snapToPeriods(plainDate(2026, 5, 9), 'quarter', SUNDAY)).toEqual(plainDate(2026, 4, 1));
  });
});
