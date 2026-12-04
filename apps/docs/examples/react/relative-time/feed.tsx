import { Inline } from '@slotted/react/inline';
import { RelativeTime } from '@slotted/react/relative-time';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useSyncExternalStore } from 'react';

const LOADED = Date.now();
/* The server and the hydrating browser draw from one fixed clock; the browser then moves to its own. */
const SERVER_CLOCK = Date.UTC(2026, 0, 1);
const subscribe = () => () => {};
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

export default function RelativeTimeFeed() {
  const now = useSyncExternalStore(
    subscribe,
    () => LOADED,
    () => SERVER_CLOCK,
  );

  /* From seconds to years: the distance, then the date itself after a week. */
  const EVENTS = [
    { id: 'e1', text: 'Order SO-10431 was placed by QUICK-Stop', at: now },
    { id: 'e2', text: 'Pick list printed at Reno', at: now - 4 * MINUTE },
    { id: 'e3', text: 'Order SO-10428 shipped from Columbus', at: now - 130 * MINUTE },
    { id: 'e4', text: 'Return RMA-311 received', at: now - DAY - 3 * 60 * MINUTE },
    { id: 'e5', text: 'Supplier Exotic Liquids updated its prices', at: now - 3 * DAY },
    { id: 'e6', text: 'Warehouse Savannah opened', at: now - 23 * DAY },
    { id: 'e7', text: 'Customer Alfreds Futterkiste joined', at: now - 3 * 365 * DAY },
  ];

  return (
    <Stack gap={2}>
      {EVENTS.map((event) => (
        <Inline key={event.id} justify="between" align="baseline" gap={4}>
          <Text>{event.text}</Text>
          <Text size="sm" tone="muted">
            <RelativeTime value={event.at} />
          </Text>
        </Inline>
      ))}
    </Stack>
  );
}
