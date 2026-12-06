import { DatePicker } from '@slotted/react/date-picker';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainYearWeek } from '@slotted/core/date';

const WEEK = plainYearWeek(2026, 49);

export default function DatePickerWeekStart() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Timesheet, United States</FieldLabel>
        <DatePicker defaultValue={WEEK} granularity="week" locale="en-US" />
        <FieldDescription>Weeks start on Sunday.</FieldDescription>
      </Field>

      <Field>
        <FieldLabel>Timesheet, Brazil</FieldLabel>
        <DatePicker defaultValue={WEEK} granularity="week" locale="pt-BR" />
        <FieldDescription>Weeks start on Sunday.</FieldDescription>
      </Field>

      <Field>
        <FieldLabel>Timesheet, Germany</FieldLabel>
        <DatePicker defaultValue={WEEK} granularity="week" locale="de-DE" />
        <FieldDescription>Weeks start on Monday, numbered by ISO 8601.</FieldDescription>
      </Field>
    </Stack>
  );
}
