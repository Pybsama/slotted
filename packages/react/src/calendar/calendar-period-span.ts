import { periodDays, periodValueOf } from '@slotted/core/date';
import type { PeriodGranularity, PlainDate, WeekRules } from '@slotted/core/date';

import { isRange } from './calendar-selection';
import type { CalendarValue } from './calendar.types';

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
