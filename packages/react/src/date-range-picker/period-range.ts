import {
  addDays,
  compareDate,
  isPlainDate,
  periodDays,
  periodValueOf,
  presetValue,
  refusalOf,
} from '@slotted/core/date';
import type {
  DateGranularity,
  DateRangeCount,
  DateRangeRules,
  PeriodGranularity,
  PeriodValue,
  WeekRules,
} from '@slotted/core/date';
import type { ChangeRequest } from '@slotted/core/state';

import type { DateRange } from '../calendar';
import type {
  DateRangePickerDayProps,
  DateRangePickerProps,
  PeriodRange,
} from './date-range-picker.types';

/** The props of the picker underneath: a run of days, at any granularity, counted in any unit. */
export type DateRangePickerBaseProps = Omit<DateRangePickerDayProps, 'count' | 'granularity'> & {
  count?: DateRangeCount | undefined;
  granularity?: DateGranularity | undefined;
};

type Run = PeriodRange<PeriodValue>;

/** A period range picker's props, read without the period type each granularity names. */
interface PeriodProps extends Omit<
  DateRangePickerBaseProps,
  'defaultValue' | 'max' | 'min' | 'onValueChange' | 'presets' | 'value'
> {
  readonly defaultValue?: Run | null | undefined;
  readonly max?: PeriodValue | undefined;
  readonly min?: PeriodValue | undefined;
  readonly onValueChange?:
    ((value: Run | null, request: ChangeRequest<Run | null>) => void) | undefined;
  readonly presets?: readonly { label: string; value: Run | (() => Run) }[] | undefined;
  readonly value?: Run | null | undefined;
}

/** The unit a run of periods is counted in. */
const COUNT = { week: 'weeks', month: 'months', quarter: 'quarters', year: 'years' } as const;

/**
 * A period range picker, as the day one over the days its periods cover: the
 * start is the first day of its period and the end the last day of its own,
 * and the bounds are the first day of `min` and the last day of `max`.
 */
export function rangePropsOf(
  props: DateRangePickerProps,
  rules: WeekRules,
): DateRangePickerBaseProps {
  if (props.granularity === undefined || props.granularity === 'day') return props;

  const unit = props.granularity;
  const { defaultValue, max, min, onValueChange, presets, value, ...rest } = props as PeriodProps;
  const days = (period: PeriodValue) => periodDays(period, unit, rules);
  const toDays = (run: Run | null): DateRange | null =>
    run === null
      ? null
      : {
          start: run.start === null ? null : days(run.start).start,
          end: run.end === null ? null : days(run.end).end,
        };
  const toPeriods = (run: unknown): Run | null => {
    if (run === null || typeof run !== 'object' || !('start' in run)) return null;
    const { end, start } = run as DateRange;
    const periodOf = (date: unknown) =>
      isPlainDate(date) ? periodValueOf(date, unit, rules) : null;

    return { start: periodOf(start), end: periodOf(end) };
  };

  return {
    ...rest,
    count: COUNT[unit],
    ...(value === undefined ? {} : { value: toDays(value) }),
    ...(defaultValue === undefined ? {} : { defaultValue: toDays(defaultValue) }),
    ...(min === undefined ? {} : { min: days(min).start }),
    ...(max === undefined ? {} : { max: days(max).end }),
    ...(presets === undefined
      ? {}
      : {
          presets: presets.map((preset) => ({
            label: preset.label,
            value: () => toDays(presetValue(preset)) ?? { start: null, end: null },
          })),
        }),
    onValueChange: (next, request) => {
      if (onValueChange === undefined) return;

      /* The request keeps its own `cancel` and `cancelled`, and carries the periods. */
      const asked = Object.create(request, {
        previous: { enumerable: true, value: toPeriods(request.previous) },
        value: { enumerable: true, value: toPeriods(next) },
      }) as ChangeRequest<Run | null>;
      onValueChange(asked.value, asked);
    },
  };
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

  const span = (date: typeof run.end) =>
    periodDays(periodValueOf(date, unit, weekRules), unit, weekRules);
  const from = direction === 1 ? addDays(run.end, 1) : addDays(span(run.end).start, -1);
  const next = { start: run.start, end: span(from).end };
  if (compareDate(next.end, next.start) < 0) return null;

  return refusalOf(next, rules) === null ? next : null;
}
