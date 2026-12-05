import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Timer } from '@slotted/react/timer';
import { Text } from '@slotted/react/typography';

/* A call's handling time: starting, pausing and a new key to reset it. */
export default function TimerStopwatch() {
  const [running, setRunning] = useState(false);
  const [call, setCall] = useState(1);

  function handleReset() {
    setRunning(false);
    setCall((count) => count + 1);
  }

  return (
    <Inline justify="between" align="center" gap={4}>
      <Text>
        Handling time{' '}
        <Timer key={call} running={running} label="Handling time" warnAt={5 * 60_000} />
      </Text>
      <Inline gap={2}>
        <Button variant="outline" onClick={() => setRunning(!running)}>
          {running ? 'Pause' : 'Start'}
        </Button>
        <Button variant="ghost" onClick={handleReset}>
          Reset
        </Button>
      </Inline>
    </Inline>
  );
}
