import { describe, expect, it } from 'vitest';

import { createDateFormat } from './format';
import { plainDate } from './plain-date';
import {
  parsePeriod,
  periodDateOf,
  periodISO,
  periodPattern,
  periodSegmentsOf,
  formatPeriod,
  periodDays,
  periodValueOf,
  weekSpan,
} from './period-field';
import { stepSegment } from './segments';

const ISO = { firstDay: 1, minimalDays: 4 };
const US = { firstDay: 0, minimalDays: 1 };
const EN = { week: 'W{week} {year}', quarter: 'Q{quarter} {year}' };
const PT = { week: 'S{week} {year}', quarter: 'T{quarter} {year}' };

describe('period field', () => {
  it('draws a week and a quarter from the catalog template, and a year alone', () => {
    const format = createDateFormat({ locale: 'en-US' });
    const shape = (granularity: 'week' | 'quarter' | 'year') =>
      periodPattern(granularity, format, EN).map((part) =>
        part.type === 'literal' ? part.value : `<${part.type}>`,
      );

    expect(shape('week').join('')).toBe('W<week> <year>');
    expect(shape('quarter').join('')).toBe('Q<quarter> <year>');
    expect(shape('year').join('')).toBe('<year>');
  });

  it('turns a week into its first day and back, under the week-numbering year', () => {
    const segments = periodSegmentsOf(plainDate(2027, 1, 2), 'week', ISO);

    expect([segments.year, segments.week]).toEqual([2026, 53]);
    expect(periodDateOf(segments, 'week', ISO)).toEqual(plainDate(2026, 12, 28));
    expect(periodDateOf({ ...segments, year: 2027 }, 'week', ISO)).toBeNull();
  });

  it('turns a quarter and a year into their first day', () => {
    expect(
      periodDateOf(periodSegmentsOf(plainDate(2026, 11, 5), 'quarter', US), 'quarter', US),
    ).toEqual(plainDate(2026, 10, 1));
    expect(periodDateOf(periodSegmentsOf(plainDate(2026, 11, 5), 'year', US), 'year', US)).toEqual(
      plainDate(2026, 1, 1),
    );
  });

  it('posts ISO 8601', () => {
    expect(periodISO(plainDate(2026, 11, 29), 'week', US)).toBe('2026-W49');
    expect(periodISO(plainDate(2026, 10, 1), 'quarter', US)).toBe('2026-Q4');
    expect(periodISO(plainDate(2026, 1, 1), 'year', US)).toBe('2026');
  });

  it('reads a pasted period in its ISO form, in the field shape, or as a day inside it', () => {
    const format = createDateFormat({ locale: 'pt-BR' });

    expect(parsePeriod('2026-W49', 'week', format, PT, US)).toEqual(plainDate(2026, 11, 29));
    expect(parsePeriod('T4 2026', 'quarter', format, PT, US)).toEqual(plainDate(2026, 10, 1));
    expect(parsePeriod('15/11/2026', 'quarter', format, PT, US)).toEqual(plainDate(2026, 10, 1));
    expect(parsePeriod('2026', 'year', format, PT, US)).toEqual(plainDate(2026, 1, 1));
    expect(parsePeriod('lunch', 'week', format, PT, US)).toBeNull();
  });

  it('ends the week segment at the year’s last week', () => {
    const reference = { ...plainDate(2027, 6, 1), weekRules: ISO };
    const last = stepSegment(
      { ...periodSegmentsOf(null, 'week', ISO), year: 2027, week: 52 },
      'week',
      1,
      reference,
    );

    expect(last.week).toBe(1);
  });

  it('writes and speaks a period', () => {
    const format = createDateFormat({ locale: 'en-US' });

    expect(formatPeriod(plainDate(2026, 10, 1), 'quarter', format, EN, US)).toBe('Q4 2026');
    expect(formatPeriod(plainDate(2026, 3, 2), 'week', format, EN, US)).toBe('W10 2026');
    expect(weekSpan(plainDate(2026, 12, 1), US, 'en-US')).toEqual({
      week: 49,
      range: 'Nov 29 – Dec 5',
    });
  });
});

describe('period values', () => {
  it('reads a date as the period it falls in, and a period as its days', () => {
    const day = plainDate(2026, 12, 3);

    expect(periodValueOf(day, 'week', US)).toEqual({ year: 2026, week: 49 });
    expect(periodValueOf(day, 'quarter', US)).toEqual({ year: 2026, quarter: 4 });
    expect(periodValueOf(day, 'year', US)).toBe(2026);
    expect(periodDays({ year: 2026, week: 49 }, 'week', US)).toEqual({
      start: plainDate(2026, 11, 29),
      end: plainDate(2026, 12, 5),
    });
    expect(periodDays({ year: 2026, month: 2 }, 'month', US)).toEqual({
      start: plainDate(2026, 2, 1),
      end: plainDate(2026, 2, 28),
    });
    expect(periodDays(2027, 'year', US).end).toEqual(plainDate(2027, 12, 31));
  });
});
