/**
 * A date field that holds a period rather than a day: a week, a month, a
 * quarter, a year. The field and the calendar keep holding a `PlainDate`, the
 * period's first day, so the whole entry model stays one model; this module
 * is the boundary that says which segments a period draws and which day they
 * make.
 */

import { yearMonthPattern } from './format';
import type { DateFormat, DatePatternPart, DateFieldName } from './format';
import { addDays, parseISODate, plainDate, toISODate } from './plain-date';
import type { PlainDate } from './plain-date';
import {
  firstDayOf,
  lastDayOf,
  parseISOYearMonth,
  toISOYearMonth,
  yearMonthOf,
} from './plain-year-month';
import type { PlainYearMonth } from './plain-year-month';
import { quarterEnd, quarterStart, toISOYearQuarter, yearQuarterOf } from './plain-year-quarter';
import type { PlainYearQuarter } from './plain-year-quarter';
import { isValidYearWeek, toISOYearWeek, weekEnd, weekStart, yearWeekOf } from './plain-year-week';
import type { PlainYearWeek } from './plain-year-week';
import { EMPTY_SEGMENTS } from './segments';
import type { SegmentState } from './segments';
import { plainSpaces } from './time-format';
import type { WeekRules } from './week-rules';

export type DateGranularity = 'day' | 'week' | 'month' | 'quarter' | 'year';

/** What a period field reads from its catalog: the shape of a week and of a quarter. */
export interface PeriodTemplates {
  /** `W{week} {year}`: the literals around the two fields, in the reader's language. */
  readonly week: string;
  /** `Q{quarter} {year}`. */
  readonly quarter: string;
}

/** The parts a field of the granularity draws, in order, with the literals between. */
export function periodPattern(
  granularity: DateGranularity,
  format: DateFormat,
  templates: PeriodTemplates,
): DatePatternPart[] {
  switch (granularity) {
    case 'day':
      return [...format.pattern];
    case 'month':
      return yearMonthPattern(format.pattern);
    case 'year':
      return format.pattern.filter((part) => part.type === 'year');
    case 'week':
      return templateParts(templates.week, format);
    case 'quarter':
      return templateParts(templates.quarter, format);
  }
}

/** The segments a period's first day fills. */
export function periodSegmentsOf(
  date: PlainDate | null,
  granularity: DateGranularity,
  rules: WeekRules,
): SegmentState {
  if (date === null) return EMPTY_SEGMENTS;

  switch (granularity) {
    case 'week': {
      const week = yearWeekOf(date, rules);

      return { ...EMPTY_SEGMENTS, year: week.year, week: week.week };
    }
    case 'quarter':
      return { ...EMPTY_SEGMENTS, year: date.year, quarter: yearQuarterOf(date).quarter };
    case 'year':
      return { ...EMPTY_SEGMENTS, year: date.year };
    case 'month':
      return { ...EMPTY_SEGMENTS, year: date.year, month: date.month, day: 1, intendedDay: 1 };
    case 'day':
      return {
        ...EMPTY_SEGMENTS,
        year: date.year,
        month: date.month,
        day: date.day,
        intendedDay: date.day,
      };
  }
}

/** The first day of the period the segments name, or `null` while one is unfilled. */
export function periodDateOf(
  segments: SegmentState,
  granularity: DateGranularity,
  rules: WeekRules,
): PlainDate | null {
  const { year } = segments;

  if (year === null || year < 1) return null;

  switch (granularity) {
    case 'week': {
      if (segments.week === null) return null;

      const week = { year, week: segments.week };

      return isValidYearWeek(week, rules) ? weekStart(week, rules) : null;
    }
    case 'quarter':
      return segments.quarter === null || segments.quarter < 1 || segments.quarter > 4
        ? null
        : quarterStart({ year, quarter: segments.quarter });
    case 'year':
      return plainDate(year, 1, 1);
    case 'month':
      return segments.month === null || segments.month < 1 || segments.month > 12
        ? null
        : plainDate(year, segments.month, 1);
    case 'day':
      return null;
  }
}

/** The fields a granularity draws, for the segments a period must fill. */
export function periodFields(granularity: DateGranularity): DateFieldName[] {
  switch (granularity) {
    case 'week':
      return ['week', 'year'];
    case 'quarter':
      return ['quarter', 'year'];
    case 'year':
      return ['year'];
    case 'month':
      return ['month', 'year'];
    case 'day':
      return ['day', 'month', 'year'];
  }
}

/** The text a form posts for the period: ISO 8601's day, month, week or year, and `YYYY-Qn`. */
export function periodISO(date: PlainDate, granularity: DateGranularity, rules: WeekRules): string {
  switch (granularity) {
    case 'week':
      return toISOYearWeek(yearWeekOf(date, rules));
    case 'quarter':
      return toISOYearQuarter(yearQuarterOf(date));
    case 'year':
      return String(date.year).padStart(4, '0');
    case 'month':
      return toISOYearMonth({ year: date.year, month: date.month });
    case 'day':
      return toISODate(date);
  }
}

/**
 * The first day of a pasted period: its ISO form (`2026-W49`, `2026-Q4`,
 * `2026-12`, `2026`), the field's own shape (`W49 2026`), or a day, which
 * names the period it falls in.
 */
export function parsePeriod(
  text: string,
  granularity: DateGranularity,
  format: DateFormat,
  templates: PeriodTemplates,
  rules: WeekRules,
): PlainDate | null {
  const trimmed = text.trim();
  const week = /^(\d{4})-?W(\d{1,2})$/i.exec(trimmed);
  const quarter = /^(\d{4})-?Q([1-4])$/i.exec(trimmed);

  if (granularity === 'week' && week !== null) {
    return periodDateOf(
      { ...EMPTY_SEGMENTS, year: Number(week[1]), week: Number(week[2]) },
      'week',
      rules,
    );
  }

  if (granularity === 'quarter' && quarter !== null) {
    return quarterStart({ year: Number(quarter[1]), quarter: Number(quarter[2]) });
  }

  if (granularity === 'year' && /^\d{4}$/.test(trimmed)) return plainDate(Number(trimmed), 1, 1);

  const month = parseISOYearMonth(trimmed);

  if (month !== null) return firstOf(plainDate(month.year, month.month, 1), granularity, rules);

  const shaped = parseTemplate(trimmed, granularity, templates);

  if (shaped !== null) return periodDateOf(shaped, granularity, rules);

  const day = parseISODate(trimmed) ?? format.parse(trimmed);

  return day === null ? null : firstOf(day, granularity, rules);
}

/** The first day of the period a day falls in. */
export function firstOf(
  date: PlainDate,
  granularity: DateGranularity,
  rules: WeekRules,
): PlainDate {
  return periodDateOf(periodSegmentsOf(date, granularity, rules), granularity, rules) ?? date;
}

function templateParts(template: string, format: DateFormat): DatePatternPart[] {
  const year = format.pattern.find((part) => part.type === 'year');

  return template
    .split(/(\{week\}|\{quarter\}|\{year\})/)
    .filter((piece) => piece !== '')
    .map((piece) => {
      const field = /^\{(week|quarter|year)\}$/.exec(piece)?.[1] as
        'week' | 'quarter' | 'year' | undefined;

      if (field === undefined) return { type: 'literal' as const, value: piece };
      if (field === 'year') return { type: 'year' as const, value: year?.value ?? 'yyyy' };

      return { type: field, value: placeholder(format.locale, field) };
    });
}

function placeholder(locale: string, field: 'week' | 'quarter'): string {
  let name: string | undefined;

  try {
    name = new Intl.DisplayNames(locale, { type: 'dateTimeField' }).of(
      field === 'week' ? 'weekOfYear' : 'quarter',
    );
  } catch {
    name = undefined;
  }

  const letter = (name ?? field).charAt(0).toLowerCase();

  return field === 'week' ? letter.repeat(2) : letter;
}

function parseTemplate(
  text: string,
  granularity: DateGranularity,
  templates: PeriodTemplates,
): SegmentState | null {
  if (granularity !== 'week' && granularity !== 'quarter') return null;

  const template = templates[granularity];
  const order = [...template.matchAll(/\{(week|quarter|year)\}/g)].map((match) => match[1]);
  const pattern = template
    .split(/\{(?:week|quarter|year)\}/)
    .map((literal) => literal.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('\\s*(\\d+)\\s*');
  const match = new RegExp(`^${pattern}$`, 'i').exec(text);

  if (match === null) return null;

  const values = Object.fromEntries(order.map((name, index) => [name, Number(match[index + 1])]));

  return {
    ...EMPTY_SEGMENTS,
    year: values.year ?? null,
    [granularity]: values[granularity] ?? null,
  };
}

/** A week's number and the days it runs between, in the locale's short words: `Nov 29 – Dec 5`. */
export function weekSpan(
  date: PlainDate,
  rules: WeekRules,
  locale: string,
): { week: number; range: string } {
  const week = yearWeekOf(date, rules);
  const start = weekStart(week, rules);
  const end = addDays(start, 6);
  const utc = (day: PlainDate) => new Date(Date.UTC(day.year, day.month - 1, day.day));
  const spaced = new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).formatRange(utc(start), utc(end));
  /* A server and a browser carry different ICU data and space the dash differently. */
  const range = plainSpaces(spaced);

  return { week: week.week, range };
}

/** A period as the field writes it: `W49 2026`, `Q4 2026`, `2026`, `December 2026`, or the day in words. */
export function formatPeriod(
  date: PlainDate,
  granularity: DateGranularity,
  format: DateFormat,
  templates: PeriodTemplates,
  rules: WeekRules,
): string {
  if (granularity === 'day') return format.describe(date);
  if (granularity === 'month') return format.monthYear(date);

  const segments = periodSegmentsOf(date, granularity, rules);

  return periodPattern(granularity, format, templates)
    .map((part) => {
      if (part.type === 'literal') return part.value;

      return format.formatNumber(segments[part.type] ?? 0, part.type);
    })
    .join('');
}

/** What a period picker holds: a week, a month, a quarter, or a year as a number. */
export type PeriodValue = PlainYearWeek | PlainYearMonth | PlainYearQuarter | number;

/** A granularity whose value is a period rather than a day. */
export type PeriodGranularity = Exclude<DateGranularity, 'day'>;

/** The period a date falls in, as the value a period picker holds. */
export function periodValueOf(
  date: PlainDate,
  granularity: PeriodGranularity,
  rules: WeekRules,
): PeriodValue {
  if (granularity === 'week') return yearWeekOf(date, rules);
  if (granularity === 'month') return yearMonthOf(date);
  if (granularity === 'quarter') return yearQuarterOf(date);

  return date.year;
}

/** The first and the last day of a period a picker holds. */
export function periodDays(
  value: PeriodValue,
  granularity: PeriodGranularity,
  rules: WeekRules,
): { start: PlainDate; end: PlainDate } {
  if (typeof value === 'number')
    return { start: plainDate(value, 1, 1), end: plainDate(value, 12, 31) };
  if (granularity === 'week') {
    const week = value as PlainYearWeek;

    return { start: weekStart(week, rules), end: weekEnd(week, rules) };
  }
  if (granularity === 'quarter') {
    const quarter = value as PlainYearQuarter;

    return { start: quarterStart(quarter), end: quarterEnd(quarter) };
  }
  const month = value as PlainYearMonth;

  return { start: firstDayOf(month), end: lastDayOf(month) };
}
