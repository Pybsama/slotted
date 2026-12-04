import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { RollingNumber, RollingNumberDefaultsProvider } from '@slotted/react/rolling-number';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* The finance board writes euros and rolls like an odometer; the margin states its own format. */
const EUR = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 } as const;

export default function RollingNumberDefaults() {
  const [week, setWeek] = useState(0);

  function handleNext() {
    setWeek((current) => current + 1);
  }

  return (
    <RollingNumberDefaultsProvider format={EUR} trend="up">
      <Stack gap={4}>
        <Stack gap={2}>
          <Inline justify="between" align="baseline" gap={4}>
            <Text>Booked revenue</Text>
            <RollingNumber value={412_000 + week * 18_400} />
          </Inline>
          <Inline justify="between" align="baseline" gap={4}>
            <Text>Open receivables</Text>
            <RollingNumber value={96_300 - week * 4_150} />
          </Inline>
          <Inline justify="between" align="baseline" gap={4}>
            <Text>Gross margin</Text>
            <RollingNumber
              value={0.412 + week * 0.003}
              format={{ style: 'percent', minimumFractionDigits: 1 }}
            />
          </Inline>
        </Stack>

        <Inline>
          <Button onClick={handleNext}>Next week</Button>
        </Inline>
      </Stack>
    </RollingNumberDefaultsProvider>
  );
}
