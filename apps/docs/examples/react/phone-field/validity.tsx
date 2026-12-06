import * as flags from 'country-flag-icons/string/3x2';
import { useState } from 'react';

import { phoneValidity } from '@slotted/core/phone';
import { Field, FieldDescription, FieldError, FieldLabel } from '@slotted/react/field';
import { PhoneField } from '@slotted/react/phone-field';

const ERRORS = {
  empty: '',
  incomplete: '',
  possible: 'No carrier uses numbers that start like this.',
  valid: '',
  invalid: 'This is not a phone number in the chosen country.',
};

export default function PhoneFieldValidity() {
  const [phone, setPhone] = useState('+12005550123');

  const validity = phoneValidity(phone);
  const error = ERRORS[validity];

  return (
    <Field invalid={error !== '' || undefined}>
      <FieldLabel>Billing contact</FieldLabel>
      <PhoneField flags={flags} value={phone} onValueChange={setPhone} />
      <FieldDescription>Checked against the numbering plan: {validity}.</FieldDescription>
      <FieldError live="polite" reserve>
        {error}
      </FieldError>
    </Field>
  );
}
