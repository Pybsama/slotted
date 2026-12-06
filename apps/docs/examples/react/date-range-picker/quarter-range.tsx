import { DateRangePicker } from '@slotted/react/date-range-picker';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { plainYearQuarter } from '@slotted/core/date';

export default function DateRangePickerQuarterRange() {
  return (
    <Field>
      <FieldLabel>Forecast horizon</FieldLabel>
      <DateRangePicker
        defaultValue={{ start: plainYearQuarter(2026, 3), end: plainYearQuarter(2027, 2) }}
        endName="to"
        granularity="quarter"
        maxLength={8}
        startName="from"
      />
      <FieldDescription>Up to two years of quarters.</FieldDescription>
    </Field>
  );
}
