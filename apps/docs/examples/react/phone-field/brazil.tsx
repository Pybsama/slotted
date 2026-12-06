import * as flags from 'country-flag-icons/string/3x2';
import { useState } from 'react';

import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { PhoneField } from '@slotted/react/phone-field';

export default function PhoneFieldBrazil() {
  const [phone, setPhone] = useState('+5511987654321');

  return (
    <Field>
      <FieldLabel>Driver phone</FieldLabel>
      <PhoneField flags={flags} value={phone} onValueChange={setPhone} />
      <FieldDescription>Saved as {phone || 'nothing'}.</FieldDescription>
    </Field>
  );
}
