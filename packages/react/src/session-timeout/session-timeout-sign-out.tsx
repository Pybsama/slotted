import { Button } from '../button';
import { AlertDialogAction } from '../dialog';
import { useSessionTimeoutContext } from './session-timeout-context';
import type { SessionTimeoutActionProps } from './session-timeout.types';

/** Ends the session in every tab; waits while a renewal runs. */
export function SessionTimeoutSignOut({
  children,
  disabled,
  tone = 'secondary',
  variant = 'outline',
  ...props
}: SessionTimeoutActionProps) {
  const { session, t } = useSessionTimeoutContext();

  return (
    <AlertDialogAction
      render={(closing) => (
        <Button
          {...closing}
          {...props}
          disabled={disabled === true || session.extending}
          tone={tone}
          variant={variant}
        >
          {children ?? t('signOut')}
        </Button>
      )}
    />
  );
}
