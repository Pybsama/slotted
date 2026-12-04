import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { RollingNumber } from '@slotted/react/rolling-number';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const USD = { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } as const;
export default function RollingNumberCurrency() {
  const [revenue, setRevenue] = useState(184_200);

  function handleBook() {
    setRevenue((current) => current + 2_450);
  }

  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Revenue today</Text>
          <RollingNumber value={revenue} format={USD} />
        </Inline>
      </Stack>

      <Inline>
        <Button onClick={handleBook}>Book an order</Button>
      </Inline>
    </Stack>
  );
}
