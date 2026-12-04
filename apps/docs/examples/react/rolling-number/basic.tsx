import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { RollingNumber } from '@slotted/react/rolling-number';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function RollingNumberBasic() {
  const [orders, setOrders] = useState(1284);

  function handleBook() {
    setOrders((current) => current + 1);
  }

  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Orders today</Text>
          <RollingNumber value={orders} />
        </Inline>
      </Stack>

      <Inline>
        <Button onClick={handleBook}>Book an order</Button>
      </Inline>
    </Stack>
  );
}
