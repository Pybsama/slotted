import * as flags from 'country-flag-icons/string/3x2';

import { Field, FieldError, FieldLabel } from '@slotted/react/field';
import { PhoneField } from '@slotted/react/phone-field';
import { Stack } from '@slotted/react/stack';

export default function PhoneFieldStates() {
  return (
    <Stack gap={4}>
      <Field invalid>
        <FieldLabel>Emergency contact</FieldLabel>
        <PhoneField defaultValue="+55119876" flags={flags} />
        <FieldError>Enter the full number, area code included.</FieldError>
      </Field>
      <Field readOnly>
        <FieldLabel>Account owner</FieldLabel>
        <PhoneField defaultValue="+5511987654321" flags={flags} />
      </Field>
      <Field disabled>
        <FieldLabel>Fax</FieldLabel>
        <PhoneField defaultValue="+551134567890" flags={flags} />
      </Field>
    </Stack>
  );
}
