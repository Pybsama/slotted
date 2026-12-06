import * as flags from 'country-flag-icons/string/3x2';

import { PhoneField } from '@slotted/react/phone-field';
import { Stack } from '@slotted/react/stack';

export default function PhoneFieldSizes() {
  return (
    <Stack gap={3}>
      <PhoneField aria-label="Phone, small" defaultValue="+5511987654321" flags={flags} size="sm" />
      <PhoneField
        aria-label="Phone, medium"
        defaultValue="+5511987654321"
        flags={flags}
        size="md"
      />
      <PhoneField aria-label="Phone, large" defaultValue="+5511987654321" flags={flags} size="lg" />
    </Stack>
  );
}
