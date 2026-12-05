import { createContext, useContext } from 'react';

import type { SessionTimeoutContextValue } from './session-timeout.types';

export const SessionTimeoutContext = createContext<SessionTimeoutContextValue | null>(null);

/**
 * The session, its words and the timer's settings, for a part or any markup
 * of the application inside `SessionTimeout`.
 */
export function useSessionTimeoutContext(): SessionTimeoutContextValue {
  const value = useContext(SessionTimeoutContext);

  if (value === null) throw new Error('A SessionTimeout part is used outside SessionTimeout.');

  return value;
}
