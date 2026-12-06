import { DatePicker } from '@slotted/react/date-picker';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { plainYearQuarter } from '@slotted/core/date';

export default function DatePickerQuarter() {
  return (
    <Field>
      <FieldLabel>Reporting quarter</FieldLabel>
      <DatePicker
        defaultValue={plainYearQuarter(2026, 2)}
        granularity="quarter"
        max={plainYearQuarter(2026, 3)}
        min={plainYearQuarter(2024, 1)}
        name="quarter"
      />
      <FieldDescription>Quarters from 2024 until the current one.</FieldDescription>
    </Field>
  );
}
