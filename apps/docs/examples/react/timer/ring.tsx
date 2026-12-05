import { Timer, TimerRing } from '@slotted/react/timer';
import { Text } from '@slotted/react/typography';

const SENT = Date.now();

/* With `from`, the ring draws the share of the minute still left. */
export default function TimerRingExample() {
  return (
    <Text>
      Approve on your phone within{' '}
      <Timer
        deadline={SENT + 60_000}
        from={SENT}
        label="Approve within"
        warnAt={20_000}
        dangerAt={10_000}
      >
        <TimerRing />
      </Timer>
    </Text>
  );
}
