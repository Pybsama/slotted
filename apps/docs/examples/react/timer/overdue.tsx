import { Stack } from '@slotted/react/stack';
import { Inline } from '@slotted/react/inline';
import { Timer } from '@slotted/react/timer';
import { Text } from '@slotted/react/typography';

/* The pickup was due 12 minutes ago: past the deadline, the timer counts how late it is. */
const DUE = Date.now() - 12 * 60_000 - 5_000;

export default function TimerOverdue() {
  return (
    <Stack gap={3}>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>Carrier pickup · Reno dock 4</Text>
        <Timer deadline={DUE} label="Carrier pickup" />
      </Inline>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>Same pickup, in words</Text>
        <Timer deadline={DUE} format="words" label="Carrier pickup" />
      </Inline>
    </Stack>
  );
}
