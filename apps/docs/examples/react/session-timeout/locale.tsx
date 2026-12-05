import { useState } from 'react';

import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { Button } from '@slotted/react/button';
import { SlottedProvider } from '@slotted/react/i18n';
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

/* The warning's words come from the catalog of the locale in force. */
export default function SessionTimeoutLocale() {
  const [signedIn, setSignedIn] = useState(false);
  const [ended, setEnded] = useState<SessionEndReason | 'none'>('none');

  function handleExpire(reason: SessionEndReason) {
    setEnded(reason);
    setSignedIn(false);
  }

  return (
    <SlottedProvider locale="pt-BR" catalogs={{ 'pt-BR': PT_BR }}>
      <Inline justify="between" align="center" gap={4}>
        <Text role="status" tone={signedIn ? undefined : 'muted'}>
          {signedIn ? 'Signed in · pt-BR' : STATUS[ended]}
        </Text>
        {signedIn && (
          <SessionTimeout
            idleTimeout={10_000}
            warningDuration={20_000}
            channel={null}
            onExpire={handleExpire}
          />
        )}
        {!signedIn && (
          <Button variant="outline" onClick={() => setSignedIn(true)}>
            Sign in
          </Button>
        )}
      </Inline>
    </SlottedProvider>
  );
}
