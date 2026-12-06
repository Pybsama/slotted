import { DatePicker } from '@slotted/react/date-picker';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';

export default function DatePickerFiscalYear() {
  return (
    <Field>
      <FieldLabel>Fiscal year</FieldLabel>
      <DatePicker defaultValue={2026} granularity="year" max={2030} min={2019} name="fiscalYear" />
      <FieldDescription>Budgets open five years ahead.</FieldDescription>
    </Field>
  );
}
