import { inheritDefaults } from '@slotted/core';
import { createContext, useContext } from 'react';

import type {
  RelativeTimeDefaults,
  RelativeTimeDefaultsProviderProps,
} from './relative-time.types';

const FALLBACK: RelativeTimeDefaults = {
  format: 'long',
  numeric: 'auto',
  absoluteAfter: 7,
  live: true,
  timeZone: undefined,
};

const RelativeTimeDefaultsContext = createContext<RelativeTimeDefaults>(FALLBACK);

/** What an instant draws here before it states anything of its own. */
export function useRelativeTimeDefaults(): RelativeTimeDefaults {
  return useContext(RelativeTimeDefaultsContext);
}

/**
 * An application states once how its instants are written. An instant that
 * states any of it itself still wins, and a nested provider overrides only
 * what it names.
 */
export function RelativeTimeDefaultsProvider({
  children,
  ...defaults
}: RelativeTimeDefaultsProviderProps) {
  const value = inheritDefaults(useRelativeTimeDefaults(), FALLBACK, defaults);

  return (
    <RelativeTimeDefaultsContext.Provider value={value}>
      {children}
    </RelativeTimeDefaultsContext.Provider>
  );
}
