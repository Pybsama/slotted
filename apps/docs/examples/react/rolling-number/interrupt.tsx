import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { RollingNumber } from '@slotted/react/rolling-number';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* Click faster than a roll lasts: each roll starts from where the last one stands. */
export default function RollingNumberInterrupt() {
  const [scans, setScans] = useState(0);

  function handleScan() {
    setScans((current) => current + 1);
  }

  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Parcels scanned</Text>
          <RollingNumber value={scans} />
        </Inline>
      </Stack>

      <Inline>
        <Button onClick={handleScan}>Scan a parcel</Button>
      </Inline>
    </Stack>
  );
}
