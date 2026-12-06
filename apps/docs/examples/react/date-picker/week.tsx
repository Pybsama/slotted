import { DatePicker } from '@slotted/react/date-picker';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { plainYearWeek } from '@slotted/core/date';

export default function DatePickerWeek() {
  return (
    <Field>
      <FieldLabel>Sprint week</FieldLabel>
      <DatePicker defaultValue={plainYearWeek(2026, 49)} granularity="week" name="sprint" />
      <FieldDescription>Planning locks on the Friday before the week starts.</FieldDescription>
    </Field>
  );
}
