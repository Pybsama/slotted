import { Inline } from '@slotted/react/inline';
import { RelativeTime } from '@slotted/react/relative-time';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useSyncExternalStore } from 'react';

const LOADED = Date.now();
/* The server and the hydrating browser draw from one fixed clock; the browser then moves to its own. */
const SERVER_CLOCK = Date.UTC(2026, 0, 1);
const subscribe = () => () => {};
const HOUR = 3_600_000;

export default function RelativeTimeFuture() {
  const now = useSyncExternalStore(
    subscribe,
    () => LOADED,
    () => SERVER_CLOCK,
  );

  const ARRIVALS = [
    { id: 'SH-2207', carrier: 'Federal Shipping', at: now + 2 * HOUR + 15 * 60_000 },
    { id: 'SH-2208', carrier: 'United Package', at: now + 26 * HOUR },
    { id: 'SH-2209', carrier: 'Speedy Express', at: now + 4 * 24 * HOUR },
  ];

  return (
    <Stack gap={2}>
      {ARRIVALS.map((arrival) => (
        <Inline key={arrival.id} justify="between" align="baseline" gap={4}>
          <Text>
            {arrival.id} · {arrival.carrier}
          </Text>
          <Text>
            Arrives <RelativeTime value={arrival.at} />
          </Text>
        </Inline>
      ))}
    </Stack>
  );
}
