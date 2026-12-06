import { describe, expect, it } from 'vitest';

import { plainDate } from './plain-date';
import {
  isPlainYearQuarter,
  plainYearQuarter,
  quarterEnd,
  quarterStart,
  toISOYearQuarter,
  yearQuarterOf,
} from './plain-year-quarter';

describe('PlainYearQuarter', () => {
  it('holds the three months of each quarter', () => {
    expect(yearQuarterOf(plainDate(2026, 11, 15))).toEqual({ year: 2026, quarter: 4 });
    expect(quarterStart({ year: 2026, quarter: 1 })).toEqual(plainDate(2026, 1, 1));
    expect(quarterEnd({ year: 2028, quarter: 1 })).toEqual(plainDate(2028, 3, 31));
    expect(quarterEnd({ year: 2026, quarter: 2 })).toEqual(plainDate(2026, 6, 30));
  });

  it('refuses a fifth quarter, and reads and writes its shape', () => {
    expect(() => plainYearQuarter(2026, 5)).toThrow(RangeError);
    expect(toISOYearQuarter(plainYearQuarter(2026, 4))).toBe('2026-Q4');
    expect(isPlainYearQuarter({ year: 2026, quarter: 4 })).toBe(true);
    expect(isPlainYearQuarter({ year: 2026, month: 4 })).toBe(false);
  });
});
