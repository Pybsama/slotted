import { keyedProps } from '@slotted/core/selector-key';
import { useLayoutEffect } from 'react';

import { useTrackerContext } from './tracker-context';
import type { TrackerLegendProps, TrackerPartProps, TrackerTextProps } from './tracker.types';

/** The line above the bar: the name at the start, the summary at the end. */
export function TrackerHeader(props: TrackerPartProps) {
  return <div {...keyedProps({ ...props, 'data-part': 'header' })} />;
}

/** What the bar tracks; it names the grid. */
export function TrackerLabel(props: TrackerTextProps) {
  const tracker = useTrackerContext();
  const { setHasLabel } = tracker;

  useLayoutEffect(() => {
    setHasLabel(true);

    return () => setHasLabel(false);
  }, [setHasLabel]);

  return <span {...keyedProps({ id: tracker.labelId, ...props, 'data-part': 'label' })} />;
}

/** The figure that sums the period up, "99.8% uptime"; it describes the grid. */
export function TrackerSummary(props: TrackerTextProps) {
  const tracker = useTrackerContext();
  const { setHasSummary } = tracker;

  useLayoutEffect(() => {
    setHasSummary(true);

    return () => setHasSummary(false);
  }, [setHasSummary]);

  return <span {...keyedProps({ id: tracker.summaryId, ...props, 'data-part': 'summary' })} />;
}

/** Where the period starts and ends, under the two ends of the bar. */
export function TrackerLegend({ end, start, ...props }: TrackerLegendProps) {
  return (
    <div
      {...keyedProps({
        ...props,
        children: (
          <>
            <span>{start}</span>
            <span>{end}</span>
          </>
        ),
        'data-part': 'legend',
      })}
    />
  );
}
