import { describe, expect, it } from 'vitest';

import { plainDate } from './plain-date';
import {
  isPlainYearWeek,
  isValidYearWeek,
  plainYearWeek,
  toISOYearWeek,
  weekEnd,
  weekStart,
  weeksInYear,
  yearWeekOf,
} from './plain-year-week';
import { weekRulesOf } from './week-rules';

const ISO = { firstDay: 1, minimalDays: 4 };
const US = { firstDay: 0, minimalDays: 1 };

describe('PlainYearWeek', () => {
  it('numbers weeks by ISO 8601 across the turn of the year', () => {
    expect(yearWeekOf(plainDate(2026, 12, 31), ISO)).toEqual({ year: 2026, week: 53 });
    expect(yearWeekOf(plainDate(2027, 1, 3), ISO)).toEqual({ year: 2026, week: 53 });
    expect(yearWeekOf(plainDate(2027, 1, 4), ISO)).toEqual({ year: 2027, week: 1 });
    expect(yearWeekOf(plainDate(2026, 12, 3), ISO)).toEqual({ year: 2026, week: 49 });
    expect(weeksInYear(2026, ISO)).toBe(53);
    expect(weeksInYear(2027, ISO)).toBe(52);
  });

  it('numbers weeks from Sunday with one day enough in the United States', () => {
    expect(yearWeekOf(plainDate(2026, 12, 27), US)).toEqual({ year: 2027, week: 1 });
    expect(yearWeekOf(plainDate(2026, 12, 3), US)).toEqual({ year: 2026, week: 49 });
    expect(weekStart({ year: 2026, week: 49 }, US)).toEqual(plainDate(2026, 11, 29));
    expect(weekEnd({ year: 2026, week: 49 }, US)).toEqual(plainDate(2026, 12, 5));
  });

  it('round-trips every week of a year through its first day', () => {
    for (let week = 1; week <= weeksInYear(2026, ISO); week += 1) {
      expect(yearWeekOf(weekStart({ year: 2026, week }, ISO), ISO)).toEqual({ year: 2026, week });
    }
  });

  it('refuses a week 53 the year lacks, and reads and writes its shape', () => {
    expect(isValidYearWeek({ year: 2027, week: 53 }, ISO)).toBe(false);
    expect(() => plainYearWeek(2026, 54)).toThrow(RangeError);
    expect(toISOYearWeek(plainYearWeek(2026, 9))).toBe('2026-W09');
    expect(isPlainYearWeek({ year: 2026, week: 9 })).toBe(true);
    expect(isPlainYearWeek(plainDate(2026, 1, 1))).toBe(false);
  });

  it('takes the rules of the locale', () => {
    expect(weekRulesOf('de-DE')).toEqual({ firstDay: 1, minimalDays: 4 });
    expect(weekRulesOf('en-US')).toEqual({ firstDay: 0, minimalDays: 1 });
    expect(weekRulesOf('pt-BR')).toEqual({ firstDay: 0, minimalDays: 1 });
  });
});
