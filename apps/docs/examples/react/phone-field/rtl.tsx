import * as flags from 'country-flag-icons/string/3x2';

import { Field, FieldLabel } from '@slotted/react/field';
import { PhoneField } from '@slotted/react/phone-field';

export default function PhoneFieldRtl() {
  return (
    <div dir="rtl">
      <Field>
        <FieldLabel>Branch phone</FieldLabel>
        <PhoneField defaultValue="+20223456789" flags={flags} locale="ar-EG" />
      </Field>
    </div>
  );
}
