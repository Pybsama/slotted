import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { RollingNumber } from '@slotted/react/rolling-number';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const WEIGHTS = [12.48, 12.51, 11.97, 12.06];
const RATES = [0.974, 0.976, 0.969, 0.981];
const KILOGRAMS = { style: 'unit', unit: 'kilogram', minimumFractionDigits: 2 } as const;
const PERCENT = { style: 'percent', minimumFractionDigits: 1 } as const;
export default function RollingNumberDecimal() {
  const [index, setIndex] = useState(0);

  function handleNext() {
    setIndex((current) => (current + 1) % WEIGHTS.length);
  }

  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Average parcel weight</Text>
          <RollingNumber value={WEIGHTS[index]!} format={KILOGRAMS} />
        </Inline>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>On-time rate</Text>
          <RollingNumber value={RATES[index]!} format={PERCENT} />
        </Inline>
      </Stack>

      <Inline>
        <Button onClick={handleNext}>Next shift</Button>
      </Inline>
    </Stack>
  );
}
