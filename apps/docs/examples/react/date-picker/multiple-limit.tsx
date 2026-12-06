import { DatePicker } from '@slotted/react/date-picker';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { addDays, startOfWeek, todayIn } from '@slotted/core/date';

const PRESETS = [
  {
    label: 'This workweek',
    value: () => {
      const monday = addDays(startOfWeek(todayIn(), 0), 1);

      return Array.from({ length: 5 }, (_, index) => addDays(monday, index));
    },
  },
];

export default function DatePickerMultipleLimit() {
  return (
    <Field>
      <FieldLabel>Interview days</FieldLabel>
      <DatePicker maxValues={5} name="interviews" presets={PRESETS} selectionMode="multiple" />
      <FieldDescription>Up to five days; the shortcut fills this week.</FieldDescription>
    </Field>
  );
}
