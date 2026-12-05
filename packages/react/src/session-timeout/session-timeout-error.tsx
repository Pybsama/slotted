import { useSessionTimeoutContext } from './session-timeout-context';
import type { SessionTimeoutErrorProps } from './session-timeout.types';

/** A line that is always there and speaks when a renewal fails, so the dialog never grows. */
export function SessionTimeoutError({ children }: SessionTimeoutErrorProps) {
  const { session, t } = useSessionTimeoutContext();

  return (
    <span data-part="error" data-part-error="" role="alert">
      {session.failed ? (children ?? t('extendFailed')) : null}
    </span>
  );
}
