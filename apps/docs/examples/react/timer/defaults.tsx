import { Stack } from '@slotted/react/stack';
import { Inline } from '@slotted/react/inline';
import { Timer, TimerDefaultsProvider } from '@slotted/react/timer';
import { Text } from '@slotted/react/typography';

const MINUTE = 60_000;
const NOW = Date.now();

/* The queue writes every timer in words, once. */
export default function TimerDefaults() {
  return (
    <TimerDefaultsProvider format="words">
      <Stack gap={3}>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Returns desk</Text>
          <Timer deadline={NOW + 95 * MINUTE} label="Returns desk closes" />
        </Inline>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Chat queue</Text>
          <Timer deadline={NOW + 4 * MINUTE} label="Next chat due" warnAt={5 * MINUTE} />
        </Inline>
      </Stack>
    </TimerDefaultsProvider>
  );
}
