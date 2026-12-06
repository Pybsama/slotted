/**
 * A run of weeks, months, quarters or years, as the days the fields and the
 * calendar hold for it, and back. None of it touches the DOM.
 */

import {
  addDays,
  compareDate,
  isPlainDate,
  periodDays,
  periodValueOf,
  refusalOf,
} from '@slotted/core/date';
import type {
  DateRangeRules,
  PeriodGranularity,
  PeriodValue,
  PlainDate,
  WeekRules,
} from '@slotted/core/date';

import type { DateRange } from '@slotted/angular/calendar';

import type { PeriodRange } from './date-range-picker-defaults';

/** The unit a run of each period is counted in. */
export const PERIOD_COUNT = {
  week: 'weeks',
  month: 'months',
  quarter: 'quarters',
  year: 'years',
} as const;

/** A run of periods as days: from the first day of its first period to the last day of its last. */
export function runDays(
  run: PeriodRange | null,
  unit: PeriodGranularity,
  rules: WeekRules,
): DateRange | null {
  if (run === null) return null;

  return {
    start: run.start === null ? null : periodDays(run.start, unit, rules).start,
    end: run.end === null ? null : periodDays(run.end, unit, rules).end,
  };
}

/** A run of days as the periods its two ends fall in. */
export function runPeriods(
  run: DateRange | null,
  unit: PeriodGranularity,
  rules: WeekRules,
): PeriodRange | null {
  if (run === null) return null;

  const periodOf = (date: PlainDate | null): PeriodValue | null =>
    isPlainDate(date) ? periodValueOf(date, unit, rules) : null;

  return { start: periodOf(run.start), end: periodOf(run.end) };
}

/**
 * A run of periods one period longer or shorter at its end, or `null` where
 * the step would cross the start or break a rule.
 */
export function stepPeriodRun(
  run: DateRange | null,
  direction: 1 | -1,
  unit: PeriodGranularity,
  weekRules: WeekRules,
  rules: DateRangeRules,
): DateRange | null {
  if (run === null || run.start === null || run.end === null) return null;

  const span = (date: PlainDate) =>
    periodDays(periodValueOf(date, unit, weekRules), unit, weekRules);
  const from = direction === 1 ? addDays(run.end, 1) : addDays(span(run.end).start, -1);
  const next = { start: run.start, end: span(from).end };
  if (compareDate(next.end, next.start) < 0) return null;

  return refusalOf(next, rules) === null ? next : null;
}
