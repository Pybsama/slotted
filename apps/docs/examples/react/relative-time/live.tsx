import { Inline } from '@slotted/react/inline';
import { RelativeTime } from '@slotted/react/relative-time';
import { Text } from '@slotted/react/typography';
import { useSyncExternalStore } from 'react';

const LOADED = Date.now();
/* The server and the hydrating browser draw from one fixed clock; the browser then moves to its own. */
const SERVER_CLOCK = Date.UTC(2026, 0, 1);
const subscribe = () => () => {};

export default function RelativeTimeLive() {
  const now = useSyncExternalStore(
    subscribe,
    () => LOADED,
    () => SERVER_CLOCK,
  );

  /* The page opened a moment ago: watch the seconds count, then the minute take over. */
  const OPENED = now;

  return (
    <Inline justify="between" align="baseline" gap={4}>
      <Text>Inventory last synced</Text>
      <RelativeTime value={OPENED} numeric="always" />
    </Inline>
  );
}
