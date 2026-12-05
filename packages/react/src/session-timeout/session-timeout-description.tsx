import { DialogDescription } from '../dialog';
import { useSessionTimeoutContext } from './session-timeout-context';
import type { SessionTimeoutDescriptionProps } from './session-timeout.types';

/** The dialog's description; the catalog's `description` unless given children. */
export function SessionTimeoutDescription({ children, ...props }: SessionTimeoutDescriptionProps) {
  const { t } = useSessionTimeoutContext();

  return <DialogDescription {...props}>{children ?? t('description')}</DialogDescription>;
}
