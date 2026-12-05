import { inheritDefaults } from '@slotted/core';
import { createContext, useContext } from 'react';

import type { TrackerDefaults, TrackerDefaultsProviderProps } from './tracker.types';

const FALLBACK: TrackerDefaults = {
  size: 'md',
};

const TrackerDefaultsContext = createContext<TrackerDefaults>(FALLBACK);

/** How a tracker is drawn here before it states anything of its own. */
export function useTrackerDefaults(): TrackerDefaults {
  return useContext(TrackerDefaultsContext);
}

/**
 * An application states once how its trackers are drawn. A tracker that
 * states its own size still wins, and a nested provider overrides only what
 * it names.
 */
export function TrackerDefaultsProvider({ children, ...defaults }: TrackerDefaultsProviderProps) {
  const value = inheritDefaults(useTrackerDefaults(), FALLBACK, defaults);

  return (
    <TrackerDefaultsContext.Provider value={value}>{children}</TrackerDefaultsContext.Provider>
  );
}
