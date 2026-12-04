import { inheritDefaults } from '@slotted/core';
import { createContext, useContext } from 'react';

import type { SensitiveDefaults, SensitiveDefaultsProviderProps } from './sensitive.types';

const FALLBACK: SensitiveDefaults = {
  reveal: 'toggle',
  hideAfter: null,
};

const SensitiveDefaultsContext = createContext<SensitiveDefaults>(FALLBACK);

/** How a sensitive value is revealed here before it states anything of its own. */
export function useSensitiveDefaults(): SensitiveDefaults {
  return useContext(SensitiveDefaultsContext);
}

/**
 * An application states once how its sensitive values are revealed. A value
 * that states any of it itself still wins, and a nested provider overrides
 * only what it names.
 */
export function SensitiveDefaultsProvider({
  children,
  ...defaults
}: SensitiveDefaultsProviderProps) {
  const value = inheritDefaults(useSensitiveDefaults(), FALLBACK, defaults);

  return (
    <SensitiveDefaultsContext.Provider value={value}>{children}</SensitiveDefaultsContext.Provider>
  );
}
