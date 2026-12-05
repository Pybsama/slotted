import { inheritDefaults } from '@slotted/core';
import { createContext, useContext } from 'react';

import type { TimerDefaults, TimerDefaultsProviderProps } from './timer.types';

const FALLBACK: TimerDefaults = {
  format: 'digital',
};

const TimerDefaultsContext = createContext<TimerDefaults>(FALLBACK);

/** How a timer is written here before it states anything of its own. */
export function useTimerDefaults(): TimerDefaults {
  return useContext(TimerDefaultsContext);
}

/**
 * An application states once how its timers are written. A timer that states
 * its own format still wins, and a nested provider overrides only what it
 * names.
 */
export function TimerDefaultsProvider({ children, ...defaults }: TimerDefaultsProviderProps) {
  const value = inheritDefaults(useTimerDefaults(), FALLBACK, defaults);

  return <TimerDefaultsContext.Provider value={value}>{children}</TimerDefaultsContext.Provider>;
}
