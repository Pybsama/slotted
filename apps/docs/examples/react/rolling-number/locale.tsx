import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { SlottedProvider } from '@slotted/react/i18n';
import { Inline } from '@slotted/react/inline';
import { RollingNumber } from '@slotted/react/rolling-number';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* The same sum in four languages: the digits that roll and the separators are the locale's. */
const LOCALES = ['en-US', 'pt-BR', 'de-DE', 'ar-EG'];
const EUR = { style: 'currency', currency: 'EUR' } as const;

export default function RollingNumberLocale() {
  const [total, setTotal] = useState(1_480.5);

  function handleAdd() {
    setTotal((current) => current + 312.25);
  }

  return (
    <Stack gap={4}>
      <Stack gap={2}>
        {LOCALES.map((locale) => (
          <Inline key={locale} justify="between" align="baseline" gap={4}>
            <Text tone="muted">{locale}</Text>
            <SlottedProvider locale={locale}>
              <RollingNumber lang={locale} value={total} format={EUR} />
            </SlottedProvider>
          </Inline>
        ))}
      </Stack>

      <Inline>
        <Button onClick={handleAdd}>Add an invoice</Button>
      </Inline>
    </Stack>
  );
}
