import { isPlainDate, periodDays, periodValueOf, presetValue } from '@slotted/core/date';
import type { DateGranularity, PeriodValue, WeekRules } from '@slotted/core/date';
import type { ChangeRequest } from '@slotted/core/state';

import type { DatePickerDayProps, DatePickerProps } from './date-picker.types';

/** The props of the picker underneath: dates, at any granularity. */
export type DatePickerBaseProps = Omit<DatePickerDayProps, 'granularity'> & {
  granularity?: DateGranularity | undefined;
};

/** A period picker's props, read without the period type each granularity names. */
interface PeriodProps extends Omit<
  DatePickerBaseProps,
  'defaultValue' | 'max' | 'min' | 'onValueChange' | 'presets' | 'value'
> {
  readonly defaultValue?: PeriodValue | null | undefined;
  readonly max?: PeriodValue | undefined;
  readonly min?: PeriodValue | undefined;
  readonly onValueChange?:
    ((value: PeriodValue | null, request: ChangeRequest<PeriodValue | null>) => void) | undefined;
  readonly presets?:
    readonly { label: string; value: PeriodValue | (() => PeriodValue) }[] | undefined;
  readonly value?: PeriodValue | null | undefined;
}

/**
 * A period picker, as the day picker over the first day of each period. The
 * bounds become the first day of `min` and the last day of `max`, so a period
 * the bounds touch is one the reader may choose.
 */
export function dayPropsOf(props: DatePickerProps, rules: WeekRules): DatePickerBaseProps {
  if (props.granularity === undefined || props.granularity === 'day') return props;

  const unit = props.granularity;
  const { defaultValue, max, min, onValueChange, presets, value, ...rest } = props as PeriodProps;
  const first = (period: PeriodValue) => periodDays(period, unit, rules).start;
  const toDate = (period: PeriodValue | null) => (period === null ? null : first(period));
  const toPeriod = (date: unknown) => (isPlainDate(date) ? periodValueOf(date, unit, rules) : null);

  return {
    ...rest,
    ...(value === undefined ? {} : { value: toDate(value) }),
    ...(defaultValue === undefined ? {} : { defaultValue: toDate(defaultValue) }),
    ...(min === undefined ? {} : { min: first(min) }),
    ...(max === undefined ? {} : { max: periodDays(max, unit, rules).end }),
    ...(presets === undefined
      ? {}
      : {
          presets: presets.map((preset) => ({
            label: preset.label,
            value: () => first(presetValue(preset)),
          })),
        }),
    onValueChange: (next, request) => {
      if (onValueChange === undefined) return;

      /* The request keeps its own `cancel` and `cancelled`, which are what the
         picker reads back, and carries the periods instead of the days. */
      const asked = Object.create(request, {
        previous: { enumerable: true, value: toPeriod(request.previous) },
        value: { enumerable: true, value: toPeriod(next) },
      }) as ChangeRequest<PeriodValue | null>;
      onValueChange(asked.value, asked);
    },
  };
}
