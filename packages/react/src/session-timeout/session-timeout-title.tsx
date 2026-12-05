import { DialogTitle } from '../dialog';
import { useSessionTimeoutContext } from './session-timeout-context';
import type { SessionTimeoutTitleProps } from './session-timeout.types';

/** The dialog's title; the catalog's `title` unless given children. */
export function SessionTimeoutTitle({ children, ...props }: SessionTimeoutTitleProps) {
  const { t } = useSessionTimeoutContext();

  return <DialogTitle {...props}>{children ?? t('title')}</DialogTitle>;
}
