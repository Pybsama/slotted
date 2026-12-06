import { DatePicker } from '@slotted/react/date-picker';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { addDays, dayOfWeek, plainDate } from '@slotted/core/date';

/* Thirty weekdays from December 1, 2026. */
const SHIFTS = Array.from({ length: 42 }, (_, index) => addDays(plainDate(2026, 12, 1), index))
  .filter((date) => dayOfWeek(date) % 6 !== 0)
  .slice(0, 30);

export default function DatePickerMultipleOverflow() {
  return (
    <Field>
      <FieldLabel>On-call shifts</FieldLabel>
      <DatePicker defaultValue={SHIFTS} name="shifts" selectionMode="multiple" />
      <FieldDescription>Thirty weekdays; the chips that do not fit are counted.</FieldDescription>
    </Field>
  );
}
