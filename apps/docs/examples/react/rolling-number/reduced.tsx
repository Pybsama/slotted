import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { RollingNumber } from '@slotted/react/rolling-number';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* Under prefers-reduced-motion the theme resolves no duration, and every number is replaced like the second. */
export default function RollingNumberReduced() {
  const [picked, setPicked] = useState(320);

  function handlePick() {
    setPicked((current) => current + 48);
  }

  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Rolling</Text>
          <RollingNumber value={picked} />
        </Inline>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Replaced, as under reduced motion</Text>
          <RollingNumber value={picked} animated={false} />
        </Inline>
      </Stack>

      <Inline>
        <Button onClick={handlePick}>Pick a batch</Button>
      </Inline>
    </Stack>
  );
}
