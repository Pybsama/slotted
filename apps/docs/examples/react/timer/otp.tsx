import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Timer } from '@slotted/react/timer';
import { Text } from '@slotted/react/typography';

const WAIT = 60_000;

/* A new code can be asked for once the last one expires; asking sets a new deadline. */
export default function TimerOtp() {
  const [sentAt, setSentAt] = useState(() => Date.now());
  const [expired, setExpired] = useState(false);

  function handleResend() {
    setSentAt(Date.now());
    setExpired(false);
  }

  return (
    <Inline justify="between" align="center" gap={4}>
      <Text tone="muted">
        Code sent to ••• 4471.{' '}
        {!expired && (
          <>
            New code in{' '}
            <Timer
              deadline={sentAt + WAIT}
              label="New code available in"
              onComplete={() => setExpired(true)}
            />
          </>
        )}
      </Text>
      <Button variant="outline" disabled={!expired} onClick={handleResend}>
        Resend code
      </Button>
    </Inline>
  );
}
