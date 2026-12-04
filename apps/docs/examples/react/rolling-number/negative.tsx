import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { RollingNumber } from '@slotted/react/rolling-number';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function RollingNumberNegative() {
  const [change, setChange] = useState(12);

  function handleShip() {
    setChange((current) => current - 25);
  }

  function handleReturn() {
    setChange((current) => current + 25);
  }

  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Net stock change, Reno</Text>
          <RollingNumber value={change} format={{ signDisplay: 'exceptZero' }} />
        </Inline>
      </Stack>

      <Inline>
        <Button onClick={handleShip}>Ship 25 units</Button>
        <Button onClick={handleReturn}>Receive 25 units</Button>
      </Inline>
    </Stack>
  );
}
