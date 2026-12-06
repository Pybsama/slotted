/**
 * The arithmetic of a calendar whose choice is a week, a month, a quarter or
 * a year: which grid is drawn, what a value widens to, where a period stands
 * in the value, and what a key does in the grids of quarters and years. None
 * of it touches the DOM.
 */

import {
  compareDate,
  periodDays,
  periodValueOf,
  plainDate,
  quarterStart,
} from '@slotted/core/date';
import type { PeriodGranularity, PlainDate, WeekRules } from '@slotted/core/date';

import type { CalendarGranularity, CalendarValue, CalendarView } from './calendar-defaults';
import { isRange } from './calendar-selection';

/** Where a period stands in the value: an end of it, inside a run, or outside. */
export type PeriodState = 'start' | 'end' | 'inside' | null;

/** What a key does in a grid of quarters or of years: move the focus, choose, or nothing. */
export type PeriodKeyAnswer = { move: PlainDate } | { choose: true } | null;

interface PeriodKeyOptions {
  readonly key: string;
  readonly forward: string;
  readonly backward: string;
  readonly focused: PlainDate;
  /** The years one page shows, for Home and End in the years. */
  readonly page: readonly number[];
}

/** The view a year walks down to; none where the year is the choice. */
export const WALKS_TO: Record<CalendarGranularity, CalendarView | null> = {
  day: 'month',
  week: 'month',
  month: 'month',
  quarter: 'quarter',
  year: null,
};

/** The grid a choice is made in: the day grid for days and weeks, else the period's own. */
export function lowestView(granularity: CalendarGranularity): CalendarView {
  return granularity === 'day' || granularity === 'week' ? 'day' : granularity;
}

/**
 * The view drawn for the one asked: never below the grid a choice is made in,
 * and the quarters only where a quarter is the choice.
 */
export function viewWithin(asked: CalendarView, lowest: CalendarView): CalendarView {
  const rank: Record<CalendarView, number> = { day: 0, month: 1, quarter: 1, year: 2 };
  if (rank[asked] < rank[lowest]) return lowest;
  if (asked === 'quarter' && lowest !== 'quarter') return 'month';
  if (asked === 'month' && lowest === 'quarter') return 'quarter';

  return asked;
}

/** The first and the last day of the period a date falls in. */
export function periodSpan(date: PlainDate, unit: PeriodGranularity, rules: WeekRules) {
  return periodDays(periodValueOf(date, unit, rules), unit, rules);
}

/**
 * A value widened to whole periods: one date becomes its period's first day,
 * a run starts on the first day of its first period and ends on the last day
 * of its last. A set is left as it is.
 */
export function snapToPeriods(
  value: CalendarValue,
  unit: PeriodGranularity,
  rules: WeekRules,
): CalendarValue {
  if (value === null || Array.isArray(value)) return value;
  if (!isRange(value)) return periodSpan(value, unit, rules).start;

  return {
    start: value.start === null ? null : periodSpan(value.start, unit, rules).start,
    end: value.end === null ? null : periodSpan(value.end, unit, rules).end,
  };
}

/** Where the period that starts on `first` stands in a value held as a run. */
export function periodStateOf(
  first: PlainDate,
  run: { start: PlainDate | null; end: PlainDate | null } | null,
  unit: PeriodGranularity,
  rules: WeekRules,
): PeriodState {
  if (run === null) return null;

  const span = periodSpan(first, unit, rules);
  const within = (date: PlainDate | null) =>
    date !== null && compareDate(date, span.start) >= 0 && compareDate(date, span.end) <= 0;
  if (within(run.start)) return 'start';
  if (within(run.end)) return 'end';

  const { end, start } = run;
  const inside =
    start !== null &&
    end !== null &&
    compareDate(span.start, start) > 0 &&
    compareDate(span.end, end) < 0;

  return inside ? 'inside' : null;
}

/**
 * The keyboard of the quarters (two columns) and of the years (three columns),
 * as the months already have it: the arrows move one cell or one row, Home and
 * End reach the first and the last cell, the page keys move one year of
 * quarters or one page of years, and Enter or Space chooses.
 */
export function periodKey(view: 'quarter' | 'year', options: PeriodKeyOptions): PeriodKeyAnswer {
  const { key, forward, backward, focused, page } = options;
  const quarters = view === 'quarter';
  const columns = quarters ? 2 : 3;
  const step = (delta: number) => ({
    move: quarters ? toQuarter(focused, delta) : plainDate(focused.year + delta, 1, 1),
  });

  switch (key) {
    case forward:
      return step(1);
    case backward:
      return step(-1);
    case 'ArrowUp':
      return step(-columns);
    case 'ArrowDown':
      return step(columns);
    case 'Home':
      return {
        move: quarters ? plainDate(focused.year, 1, 1) : plainDate(page[0] ?? focused.year, 1, 1),
      };
    case 'End':
      return {
        move: quarters
          ? plainDate(focused.year, 10, 1)
          : plainDate(page.at(-1) ?? focused.year, 1, 1),
      };
    case 'PageUp':
      return step(quarters ? -4 : -page.length);
    case 'PageDown':
      return step(quarters ? 4 : page.length);
    case 'Enter':
    case ' ':
      return { choose: true };
    default:
      return null;
  }
}

function toQuarter(date: PlainDate, delta: number): PlainDate {
  const index = date.year * 4 + Math.ceil(date.month / 3) - 1 + delta;

  return quarterStart({ year: Math.floor(index / 4), quarter: (index % 4) + 1 });
}
