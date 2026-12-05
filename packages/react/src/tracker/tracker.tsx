import '@slotted/styles/tracker/tracker.css';

import { keyedProps } from '@slotted/core/selector-key';
import { useId, useState } from 'react';

import { readTitleId } from '../title-id/read-title-id';
import { TrackerContext } from './tracker-context';
import type { TrackerContextValue } from './tracker-context';
import { useTrackerDefaults } from './tracker-defaults';
import { TrackerLabel, TrackerSummary } from './tracker-parts';
import type { TrackerProps, TrackerRootProps } from './tracker.types';

/**
 * A row of blocks, one status per period, with its name, its summary and
 * the ends of its period. The root holds the items; `TrackerBar` draws them.
 */
export function Tracker({
  children,
  items,
  messages,
  onActivate,
  render,
  size,
  ...nativeProps
}: TrackerProps) {
  const defaults = useTrackerDefaults();
  const id = useId();
  const [hasLabel, setHasLabel] = useState(false);
  const [hasSummary, setHasSummary] = useState(false);

  /* Read from the children on the first render, the server's included; a part
     wrapped in a component of the application registers itself instead. */
  const labelId = readTitleId(children, {
    root: Tracker,
    title: TrackerLabel,
    fallback: `${id}-label`,
  });
  const summaryId = readTitleId(children, {
    root: Tracker,
    title: TrackerSummary,
    fallback: `${id}-summary`,
  });

  const context: TrackerContextValue = {
    items,
    labelId: labelId ?? `${id}-label`,
    summaryId: summaryId ?? `${id}-summary`,
    hasLabel: hasLabel || labelId !== null,
    hasSummary: hasSummary || summaryId !== null,
    setHasLabel,
    setHasSummary,
    onActivate,
    messages,
  };

  const rootProps = keyedProps({
    ...nativeProps,
    children: <TrackerContext.Provider value={context}>{children}</TrackerContext.Provider>,
    'data-part': 'root',
    'data-size': size ?? defaults.size,
    'data-ui': 'tracker',
  }) as TrackerRootProps;

  return render === undefined ? <div {...rootProps} /> : render(rootProps);
}
