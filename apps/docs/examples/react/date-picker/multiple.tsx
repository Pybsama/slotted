import { DatePicker } from '@slotted/react/date-picker';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { plainDate } from '@slotted/core/date';

const LEAVE = [plainDate(2026, 12, 21), plainDate(2026, 12, 22), plainDate(2026, 12, 23)];

export default function DatePickerMultiple() {
  return (
    <Field>
      <FieldLabel>Days of leave</FieldLabel>
      <DatePicker defaultValue={LEAVE} name="leave" selectionMode="multiple" />
      <FieldDescription>Type a date to add it, or choose days in the calendar.</FieldDescription>
    </Field>
  );
}
