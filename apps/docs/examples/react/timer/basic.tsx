import { Inline } from '@slotted/react/inline';
import { Timer } from '@slotted/react/timer';
import { Text } from '@slotted/react/typography';

const MINUTE = 60_000;
/* The ticket arrived 46 minutes ago and its first reply is due within two hours. */
const DUE = Date.now() + 74 * MINUTE;

export default function TimerBasic() {
  return (
    <Inline justify="between" align="baseline" gap={4}>
      <Text>First reply due · #4821</Text>
      <Timer deadline={DUE} label="First reply due" warnAt={30 * MINUTE} dangerAt={10 * MINUTE} />
    </Inline>
  );
}
