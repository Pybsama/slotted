import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { PhoneField } from '@slotted/react/phone-field';

export default function PhoneFieldFlags() {
  return (
    <Field>
      <FieldLabel>Office phone</FieldLabel>
      <PhoneField countries={['DE', 'AT', 'CH']} defaultCountry="DE" defaultValue="+49301234567" />
      <FieldDescription>
        Without flags passed in, the country reads as its ISO code.
      </FieldDescription>
    </Field>
  );
}
