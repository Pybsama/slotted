import { Timer } from '../timer';
import { SessionTimeoutDial } from './session-timeout-dial';
import { useSessionTimeoutContext } from './session-timeout-context';
import type { SessionTimeoutTimerProps } from './session-timeout.types';

/** The time left of the warning, with its tones; the dial beside the digits unless told otherwise. */
export function SessionTimeoutTimer({
  children = <SessionTimeoutDial />,
}: SessionTimeoutTimerProps) {
  const { session, t, warnAt, dangerAt, format } = useSessionTimeoutContext();

  return (
    <Timer
      dangerAt={dangerAt}
      deadline={session.endsAt}
      format={format}
      from={session.warnsAt}
      label={t('timeLeft')}
      warnAt={warnAt}
    >
      {children}
    </Timer>
  );
}
