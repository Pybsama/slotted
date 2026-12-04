import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { RollingNumber } from '@slotted/react/rolling-number';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* From one place to five: the new places roll up from 0, the ones keep their column. */
export default function RollingNumberMagnitude() {
  const [backorders, setBackorders] = useState(9);

  function handleToggle() {
    setBackorders((current) => (current === 9 ? 10_000 : 9));
  }

  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Backordered units</Text>
          <RollingNumber value={backorders} />
        </Inline>
      </Stack>

      <Inline>
        <Button onClick={handleToggle}>
          {backorders === 9 ? 'Receive a bulk order' : 'Clear the backlog'}
        </Button>
      </Inline>
    </Stack>
  );
}
