import * as flags from 'country-flag-icons/string/3x2';

import { Field, FieldLabel } from '@slotted/react/field';
import { PhoneField } from '@slotted/react/phone-field';

export default function PhoneFieldPreferred() {
  return (
    <Field>
      <FieldLabel>Customer phone</FieldLabel>
      <PhoneField defaultCountry="PT" flags={flags} preferredCountries={['BR', 'PT', 'AO', 'MZ']} />
    </Field>
  );
}
