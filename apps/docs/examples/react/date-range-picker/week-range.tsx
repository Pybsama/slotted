import { DateRangePicker } from '@slotted/react/date-range-picker';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { plainYearWeek } from '@slotted/core/date';

export default function DateRangePickerWeekRange() {
  return (
    <Field>
      <FieldLabel>Release train</FieldLabel>
      <DateRangePicker
        defaultValue={{ start: plainYearWeek(2026, 49), end: plainYearWeek(2027, 2) }}
        granularity="week"
        maxLength={6}
        minLength={2}
      />
      <FieldDescription>A train runs two to six weeks.</FieldDescription>
    </Field>
  );
}
