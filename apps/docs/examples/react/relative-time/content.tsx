import { Inline } from '@slotted/react/inline';
import { RelativeTime } from '@slotted/react/relative-time';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useSyncExternalStore } from 'react';

const LOADED = Date.now();
/* The server and the hydrating browser draw from one fixed clock; the browser then moves to its own. */
const SERVER_CLOCK = Date.UTC(2026, 0, 1);
const subscribe = () => () => {};

export default function RelativeTimeContent() {
  const now = useSyncExternalStore(
    subscribe,
    () => LOADED,
    () => SERVER_CLOCK,
  );

  return (
    <Stack gap={2}>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>Contract renewal</Text>
        <RelativeTime value={now + 400 * 24 * 3_600_000} absoluteAfter={null} />
      </Inline>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>Last login, read as a number</Text>
        <RelativeTime value={now - 26 * 3_600_000} numeric="always" />
      </Inline>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>Delivery not yet scheduled</Text>
        <RelativeTime value="" placeholder="—" />
      </Inline>
    </Stack>
  );
}
