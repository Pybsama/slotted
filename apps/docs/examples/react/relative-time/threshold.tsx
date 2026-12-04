import { Inline } from '@slotted/react/inline';
import { RelativeTime } from '@slotted/react/relative-time';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useSyncExternalStore } from 'react';

const LOADED = Date.now();
/* The server and the hydrating browser draw from one fixed clock; the browser then moves to its own. */
const SERVER_CLOCK = Date.UTC(2026, 0, 1);
const subscribe = () => () => {};

export default function RelativeTimeThreshold() {
  const now = useSyncExternalStore(
    subscribe,
    () => LOADED,
    () => SERVER_CLOCK,
  );

  /* One instant ten days ago, under three thresholds. */
  const RECEIVED = now - 10 * 24 * 3_600_000;

  return (
    <Stack gap={2}>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>After one day</Text>
        <RelativeTime value={RECEIVED} absoluteAfter={1} />
      </Inline>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>After a week (default)</Text>
        <RelativeTime value={RECEIVED} />
      </Inline>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>Never</Text>
        <RelativeTime value={RECEIVED} absoluteAfter={null} />
      </Inline>
    </Stack>
  );
}
