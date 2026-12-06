import * as flags from 'country-flag-icons/string/3x2';

import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { PhoneField } from '@slotted/react/phone-field';

export default function PhoneFieldUnitedStates() {
  return (
    <Field>
      <FieldLabel>Warehouse phone</FieldLabel>
      <PhoneField defaultCountry="US" defaultValue="+12015550123" flags={flags} />
      <FieldDescription>Area code first, as (201) 555-0123.</FieldDescription>
    </Field>
  );
}
