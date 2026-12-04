import { Inline } from '@slotted/react/inline';
import { RelativeTime } from '@slotted/react/relative-time';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useSyncExternalStore } from 'react';

const LOADED = Date.now();
/* The server and the hydrating browser draw from one fixed clock; the browser then moves to its own. */
const SERVER_CLOCK = Date.UTC(2026, 0, 1);
const subscribe = () => () => {};
const FORMATS = ['long', 'short', 'narrow'] as const;

export default function RelativeTimeFormats() {
  const now = useSyncExternalStore(
    subscribe,
    () => LOADED,
    () => SERVER_CLOCK,
  );

  const SYNCED = now - 3 * 3_600_000 - 20 * 60_000;

  return (
    <Stack gap={2}>
      {FORMATS.map((format) => (
        <Inline key={format} justify="between" align="baseline" gap={4}>
          <Text tone="muted">{format}</Text>
          <RelativeTime value={SYNCED} format={format} />
        </Inline>
      ))}
    </Stack>
  );
}
