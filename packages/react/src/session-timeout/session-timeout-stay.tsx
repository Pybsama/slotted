import { Button } from '../button';
import { AlertDialogCancel } from '../dialog';
import { useSessionTimeoutContext } from './session-timeout-context';
import type { SessionTimeoutActionProps } from './session-timeout.types';

/** Renews the session; holds the focus when the warning opens and loads while the renewal runs. */
export function SessionTimeoutStay({ children, ...props }: SessionTimeoutActionProps) {
  const { session, t } = useSessionTimeoutContext();

  return (
    <AlertDialogCancel
      render={(closing) => (
        <Button {...closing} {...props} loading={session.extending}>
          {children ?? t('stay')}
        </Button>
      )}
    />
  );
}
