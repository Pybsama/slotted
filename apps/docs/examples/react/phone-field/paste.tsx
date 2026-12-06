import * as flags from 'country-flag-icons/string/3x2';
import { useState } from 'react';

import type { CountryCode } from '@slotted/core/phone';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { PhoneField } from '@slotted/react/phone-field';

export default function PhoneFieldPaste() {
  const [country, setCountry] = useState<CountryCode>('BR');
  const [phone, setPhone] = useState('');

  return (
    <Field>
      <FieldLabel>Supplier phone</FieldLabel>
      <PhoneField
        country={country}
        flags={flags}
        value={phone}
        onCountryChange={setCountry}
        onValueChange={setPhone}
      />
      <FieldDescription>
        Paste +44 20 7946 0958 or 0049 30 123456. Now {country}, {phone || 'no number'}.
      </FieldDescription>
    </Field>
  );
}
