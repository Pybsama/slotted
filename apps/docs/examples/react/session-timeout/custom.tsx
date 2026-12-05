import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { DialogBody, DialogFooter, DialogHeader } from '@slotted/react/dialog';
import { Inline } from '@slotted/react/inline';
import {
  SessionTimeout,
  SessionTimeoutDescription,
  SessionTimeoutError,
  SessionTimeoutSignOut,
  SessionTimeoutStay,
  SessionTimeoutTimer,
  SessionTimeoutTitle,
} from '@slotted/react/session-timeout';
import type { SessionEndReason } from '@slotted/react/session-timeout';
import { TimerRing } from '@slotted/react/timer';
import { Text } from '@slotted/react/typography';

const STATUS: Record<SessionEndReason | 'none', string> = {
  none: 'Not signed in.',
  timeout: 'Signed out after inactivity.',
  signOut: 'Signed out.',
  elsewhere: 'Signed out in another tab.',
};

/* The parts recomposed in the application's own look: a header, the ring in a row, its own words. */
export default function SessionTimeoutCustom() {
  const [signedIn, setSignedIn] = useState(false);
  const [ended, setEnded] = useState<SessionEndReason | 'none'>('none');

  function handleExpire(reason: SessionEndReason) {
    setEnded(reason);
    setSignedIn(false);
  }

  return (
    <Inline justify="between" align="center" gap={4}>
      <Text role="status" tone={signedIn ? undefined : 'muted'}>
        {signedIn ? 'Signed in · a custom warning in 10 seconds' : STATUS[ended]}
      </Text>
      {signedIn && (
        <SessionTimeout
          idleTimeout={10_000}
          warningDuration={20_000}
          channel={null}
          onExpire={handleExpire}
        >
          <DialogHeader>
            <SessionTimeoutTitle>Still working on the March close?</SessionTimeoutTitle>
            <SessionTimeoutDescription>
              Your ledger stays locked while you are away.
            </SessionTimeoutDescription>
          </DialogHeader>

          <DialogBody>
            <Inline justify="between" align="center" gap={4}>
              <Text tone="muted">Signing out in</Text>
              <SessionTimeoutTimer>
                <TimerRing />
              </SessionTimeoutTimer>
            </Inline>
            <SessionTimeoutError />
          </DialogBody>

          <DialogFooter>
            <SessionTimeoutSignOut variant="ghost">Sign out now</SessionTimeoutSignOut>
            <SessionTimeoutStay>Keep working</SessionTimeoutStay>
          </DialogFooter>
        </SessionTimeout>
      )}
      {!signedIn && (
        <Button variant="outline" onClick={() => setSignedIn(true)}>
          Sign in
        </Button>
      )}
    </Inline>
  );
}
