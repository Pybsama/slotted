import { describe, expect, it } from 'vitest';

import { dateSetChange, withinLimit } from './date-set';
import { plainDate } from './plain-date';

describe('dateSetChange', () => {
  it('names the dates a write brought in and took out', () => {
    const before = [plainDate(2026, 12, 1), plainDate(2026, 12, 3)];
    const after = [plainDate(2026, 12, 3), plainDate(2026, 12, 8)];

    const change = dateSetChange(before, after);

    expect(change.added).toEqual([plainDate(2026, 12, 8)]);
    expect(change.removed).toEqual([plainDate(2026, 12, 1)]);
  });

  it('finds nothing between equal sets', () => {
    const dates = [plainDate(2026, 12, 1)];

    expect(dateSetChange(dates, [plainDate(2026, 12, 1)])).toEqual({ added: [], removed: [] });
  });
});

describe('withinLimit', () => {
  it('holds a count up to the limit, and any count without one', () => {
    expect(withinLimit(5, 5)).toBe(true);
    expect(withinLimit(6, 5)).toBe(false);
    expect(withinLimit(400, undefined)).toBe(true);
  });
});
