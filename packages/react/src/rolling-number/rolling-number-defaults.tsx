import { inheritDefaults } from '@slotted/core';
import { createContext, useContext } from 'react';

import type {
  RollingNumberDefaults,
  RollingNumberDefaultsProviderProps,
} from './rolling-number.types';

const FALLBACK: RollingNumberDefaults = {
  format: undefined,
  trend: 'auto',
  animated: true,
};

const RollingNumberDefaultsContext = createContext<RollingNumberDefaults>(FALLBACK);

/** What a rolling number draws here before it states anything of its own. */
export function useRollingNumberDefaults(): RollingNumberDefaults {
  return useContext(RollingNumberDefaultsContext);
}

/**
 * An application states once how its rolling numbers are formatted and move.
 * A number that states any of it itself still wins, and a nested provider
 * overrides only what it names.
 */
export function RollingNumberDefaultsProvider({
  children,
  ...defaults
}: RollingNumberDefaultsProviderProps) {
  const value = inheritDefaults(useRollingNumberDefaults(), FALLBACK, defaults);

  return (
    <RollingNumberDefaultsContext.Provider value={value}>
      {children}
    </RollingNumberDefaultsContext.Provider>
  );
}
