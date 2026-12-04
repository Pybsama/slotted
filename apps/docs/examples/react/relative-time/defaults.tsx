import { Inline } from '@slotted/react/inline';
import { RelativeTime, RelativeTimeDefaultsProvider } from '@slotted/react/relative-time';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useSyncExternalStore } from 'react';

const LOADED = Date.now();
/* The server and the hydrating browser draw from one fixed clock; the browser then moves to its own. */
const SERVER_CLOCK = Date.UTC(2026, 0, 1);
const subscribe = () => () => {};
const DAY = 24 * 3_600_000;

/* The audit log writes short distances and never the date itself; one entry states its own. */
export default function RelativeTimeDefaults() {
  const now = useSyncExternalStore(
    subscribe,
    () => LOADED,
    () => SERVER_CLOCK,
  );

  return (
    <RelativeTimeDefaultsProvider format="short" absoluteAfter={null}>
      <Stack gap={2}>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Price list approved</Text>
          <RelativeTime value={now - 40 * 60_000} />
        </Inline>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Credit limit raised</Text>
          <RelativeTime value={now - 45 * DAY} />
        </Inline>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Account created</Text>
          <RelativeTime value={now - 400 * DAY} absoluteAfter={30} />
        </Inline>
      </Stack>
    </RelativeTimeDefaultsProvider>
  );
}
