import { RelativeTime } from '@slotted/react/relative-time';
import { Text } from '@slotted/react/typography';
import { useSyncExternalStore } from 'react';

const LOADED = Date.now();
/* The server and the hydrating browser draw from one fixed clock; the browser then moves to its own. */
const SERVER_CLOCK = Date.UTC(2026, 0, 1);
const subscribe = () => () => {};

export default function RelativeTimeBasic() {
  const now = useSyncExternalStore(
    subscribe,
    () => LOADED,
    () => SERVER_CLOCK,
  );

  const PAID = now - 42 * 60_000;

  return (
    <Text>
      Ernst Handel paid invoice INV-2041 <RelativeTime value={PAID} />.
    </Text>
  );
}
