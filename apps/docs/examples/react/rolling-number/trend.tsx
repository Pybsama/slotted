import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { RollingNumber } from '@slotted/react/rolling-number';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* One sequence, three directions: 128, then 131, then 127. */
const VALUES = [128, 131, 127];
export default function RollingNumberTrend() {
  const [index, setIndex] = useState(0);

  function handleNext() {
    setIndex((current) => (current + 1) % VALUES.length);
  }

  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>By the sign of the change</Text>
          <RollingNumber value={VALUES[index]!} />
        </Inline>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Always up, like an odometer</Text>
          <RollingNumber value={VALUES[index]!} trend="up" />
        </Inline>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Always down, like a countdown</Text>
          <RollingNumber value={VALUES[index]!} trend="down" />
        </Inline>
      </Stack>

      <Inline>
        <Button onClick={handleNext}>Next reading</Button>
      </Inline>
    </Stack>
  );
}
