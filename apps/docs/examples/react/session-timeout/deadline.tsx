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

/* The token ends 40 seconds after signing in: the warning opens at 20, whatever the activity. */
export default function SessionTimeoutDeadline() {
  const [signedIn, setSignedIn] = useState(false);
  const [ended, setEnded] = useState<SessionEndReason | 'none'>('none');
  const [expiresAt, setExpiresAt] = useState(0);

  function handleExpire(reason: SessionEndReason) {
    setEnded(reason);
    setSignedIn(false);
  }

  function handleSignIn() {
    setExpiresAt(Date.now() + 40_000);
    setSignedIn(true);
  }

  function handleExtend() {
    const next = Date.now() + 40_000;

    setExpiresAt(next);

    return next;
  }

  return (
    <Inline justify="between" align="center" gap={4}>
      <Text role="status" tone={signedIn ? undefined : 'muted'}>
        {signedIn
          ? `Token valid until ${new Date(expiresAt).toLocaleTimeString('en-US')}`
          : STATUS[ended]}
      </Text>
      {signedIn && (
        <SessionTimeout
          idleTimeout={15 * 60_000}
          warningDuration={20_000}
          expiresAt={expiresAt}
          channel={null}
          onExtend={handleExtend}
          onExpire={handleExpire}
        />
      )}
      {!signedIn && (
        <Button variant="outline" onClick={handleSignIn}>
          Sign in
        </Button>
      )}
    </Inline>
  );
}
