import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { SessionTimeout } from '@slotted/react/session-timeout';
import type { SessionEndReason } from '@slotted/react/session-timeout';
import { Text } from '@slotted/react/typography';

const STATUS: Record<SessionEndReason | 'none', string> = {
  none: 'Not signed in.',
  timeout: 'Signed out after inactivity.',
  signOut: 'Signed out.',
  elsewhere: 'Signed out in another tab.',
};

/* The first renewal fails after a second, as a lost connection would; the next one succeeds. */
export default function SessionTimeoutRenew() {
  const [signedIn, setSignedIn] = useState(false);
  const [ended, setEnded] = useState<SessionEndReason | 'none'>('none');
  const [attempts, setAttempts] = useState(0);

  function handleExpire(reason: SessionEndReason) {
    setEnded(reason);
    setSignedIn(false);
  }

  function handleExtend() {
    const attempt = attempts + 1;

    setAttempts(attempt);

    return new Promise<void>((resolve, reject) => {
      setTimeout(() => (attempt % 2 === 1 ? reject(new Error('Network error')) : resolve()), 1_000);
    });
  }

  return (
    <Inline justify="between" align="center" gap={4}>
      <Text role="status" tone={signedIn ? undefined : 'muted'}>
        {signedIn ? `Signed in · ${String(attempts)} renewal attempts` : STATUS[ended]}
      </Text>
      {signedIn && (
        <SessionTimeout
          idleTimeout={10_000}
          warningDuration={20_000}
          channel={null}
          onExtend={handleExtend}
          onExpire={handleExpire}
        />
      )}
      {!signedIn && (
        <Button variant="outline" onClick={() => setSignedIn(true)}>
          Sign in
        </Button>
      )}
    </Inline>
  );
}
