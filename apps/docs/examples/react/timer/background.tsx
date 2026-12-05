import { Stack } from '@slotted/react/stack';
import { Inline } from '@slotted/react/inline';
import { Timer } from '@slotted/react/timer';
import { Text } from '@slotted/react/typography';

const STARTED = Date.now();

/* Switch to another tab and come back: the time is read from the clock, so it never falls behind. */
export default function TimerBackground() {
  return (
    <Stack gap={3}>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>Inventory count started</Text>
        <Timer label="Inventory count running" />
      </Inline>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>Count locks in</Text>
        <Timer deadline={STARTED + 10 * 60_000} label="Count locks in" />
      </Inline>
    </Stack>
  );
}
