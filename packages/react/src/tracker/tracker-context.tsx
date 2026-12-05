import type { TrackerItem } from '@slotted/core/tracker';
import { createContext, useContext } from 'react';

import type { TrackerProps } from './tracker.types';

export interface TrackerContextValue {
  items: readonly TrackerItem[];
  labelId: string;
  summaryId: string;
  hasLabel: boolean;
  hasSummary: boolean;
  setHasLabel: (present: boolean) => void;
  setHasSummary: (present: boolean) => void;
  onActivate: TrackerProps['onActivate'];
  messages: TrackerProps['messages'];
}

export const TrackerContext = createContext<TrackerContextValue | null>(null);

/** The tracker a part belongs to; a part outside one is a mistake the page should see. */
export function useTrackerContext(): TrackerContextValue {
  const context = useContext(TrackerContext);

  if (context === null) throw new Error('A tracker part was rendered outside <Tracker>.');

  return context;
}
