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

/* Sign in here and in a second tab: activity in one extends both, and signing out in one ends both. */
export default function SessionTimeoutTabs() {
  const [signedIn, setSignedIn] = useState(false);
  const [ended, setEnded] = useState<SessionEndReason | 'none'>('none');

  function handleExpire(reason: SessionEndReason) {
    setEnded(reason);
    setSignedIn(false);
  }

  return (
    <Inline justify="between" align="center" gap={4}>
      <Text role="status" tone={signedIn ? undefined : 'muted'}>
        {signedIn ? 'Signed in · shared with your other tabs' : STATUS[ended]}
      </Text>
      {signedIn && (
        <SessionTimeout
          idleTimeout={10_000}
          warningDuration={20_000}
          channel="northwind-session"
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
