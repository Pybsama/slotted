import '@slotted/styles/session-timeout/session-timeout.css';
import { SESSION_DANGER_AT, sessionWarnAt } from '@slotted/core/session-timeout';
import { sessionTimeoutMessages } from '@slotted/core/i18n';

import { AlertDialog, DialogBody, DialogContent, DialogFooter } from '../dialog';
import type { DialogChangeRequest } from '../dialog';
import { useMessages } from '../i18n';
import { SessionTimeoutContext } from './session-timeout-context';
import { SessionTimeoutDescription } from './session-timeout-description';
import { SessionTimeoutError } from './session-timeout-error';
import { SessionTimeoutSignOut } from './session-timeout-sign-out';
import { SessionTimeoutStay } from './session-timeout-stay';
import { SessionTimeoutTimer } from './session-timeout-timer';
import { SessionTimeoutTitle } from './session-timeout-title';
import type { SessionTimeoutProps } from './session-timeout.types';
import { useSessionTimeout } from './use-session-timeout';

/**
 * Warns before a session ends for inactivity, in an alert dialog led by a
 * dial of the time left. "Stay signed in" holds the focus and renews the
 * session, as Escape does; "Sign out" ends it in every tab. Activity on the
 * page during the warning does not dismiss it. Children replace the default
 * content with the application's own composition of the parts.
 */
export function SessionTimeout({
  warnAt,
  dangerAt = SESSION_DANGER_AT,
  format,
  children,
  ...options
}: SessionTimeoutProps) {
  const t = useMessages(sessionTimeoutMessages, options.messages);
  const session = useSessionTimeout(options);
  const context = {
    session,
    t,
    warnAt: warnAt ?? sessionWarnAt(session.warnsAt, session.endsAt),
    dangerAt,
    format,
  };

  function handleOpenChange(open: boolean, request: DialogChangeRequest) {
    if (open) return;
    if (request.result === 'confirm') session.signOut();
    else session.extend();
  }

  return (
    <SessionTimeoutContext.Provider value={context}>
      <AlertDialog open={session.phase === 'warning'} onOpenChange={handleOpenChange}>
        <DialogContent>
          {children ?? (
            <>
              <DialogBody>
                <div
                  data-loading={session.extending ? '' : undefined}
                  data-part="root"
                  data-part-root=""
                  data-ui="session-timeout"
                  data-ui-session-timeout=""
                >
                  <SessionTimeoutTimer />
                  <SessionTimeoutTitle />
                  <SessionTimeoutDescription />
                  <SessionTimeoutError />
                </div>
              </DialogBody>

              <DialogFooter>
                <SessionTimeoutSignOut />
                <SessionTimeoutStay />
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </AlertDialog>
    </SessionTimeoutContext.Provider>
  );
}
