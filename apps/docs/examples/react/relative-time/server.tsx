import { Inline } from '@slotted/react/inline';
import { RelativeTime } from '@slotted/react/relative-time';
import { Text } from '@slotted/react/typography';

/* A report renders the clock it was generated with, and does not move. */
const GENERATED = Date.UTC(2026, 2, 12, 9, 30);
const CLOSED = Date.UTC(2026, 2, 12, 6, 0);

export default function RelativeTimeServer() {
  return (
    <Inline justify="between" align="baseline" gap={4}>
      <Text>Books closed</Text>
      <RelativeTime value={CLOSED} now={GENERATED} live={false} timeZone="UTC" />
    </Inline>
  );
}
