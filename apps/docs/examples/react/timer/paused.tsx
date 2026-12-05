import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Timer } from '@slotted/react/timer';
import { Text } from '@slotted/react/typography';

/* A picking wave on hold: the countdown keeps what is left and resumes from it. */
export default function TimerPaused() {
  const [running, setRunning] = useState(false);

  return (
    <Inline justify="between" align="center" gap={4}>
      <Text>
        Wave 12 closes in{' '}
        <Timer duration={25 * 60_000} running={running} label="Wave 12 closes in" />
      </Text>
      <Button variant="outline" onClick={() => setRunning(!running)}>
        {running ? 'Hold wave' : 'Resume wave'}
      </Button>
    </Inline>
  );
}
