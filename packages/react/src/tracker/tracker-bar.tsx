import { trackerMessages } from '@slotted/core/i18n';
import { createRovingTabindex } from '@slotted/core/focus';
import { keyedProps } from '@slotted/core/selector-key';
import { groupTrackerItems, trackerName } from '@slotted/core/tracker';
import type { TrackerGroup, TrackerWords } from '@slotted/core/tracker';
import { useEffect, useRef } from 'react';

import { useMessages } from '../i18n';
import { TrackerCell } from './tracker-cell';
import { useTrackerContext } from './tracker-context';
import type { TrackerPartProps } from './tracker.types';
import { useCapacity } from './use-capacity';

const CELL_SELECTOR = '[data-part="cell"]';

/**
 * The blocks, as a grid of one row: one tab stop, the arrows, Home and End
 * move along it. When the row is too narrow for one block per item, each
 * block stands for consecutive items and takes their worst status.
 */
export function TrackerBar(props: TrackerPartProps) {
  const tracker = useTrackerContext();
  const t = useMessages(trackerMessages, tracker.messages);
  const row = useRef<HTMLDivElement>(null);
  const capacity = useCapacity(row, tracker.items.length);

  useEffect(() => {
    const element = row.current;

    if (element === null) return undefined;

    const roving = createRovingTabindex(element, { itemSelector: CELL_SELECTOR, loop: false });
    const observer = new MutationObserver(() => roving.refresh());

    observer.observe(element, { childList: true });

    return () => {
      observer.disconnect();
      roving.destroy();
    };
  }, []);

  const groups = groupTrackerItems(tracker.items, capacity);
  const { onActivate } = tracker;
  const activate =
    onActivate === undefined ? undefined : (group: TrackerGroup) => onActivate(group.items);

  return (
    <div
      {...keyedProps({
        ...props,
        'aria-describedby': tracker.hasSummary ? tracker.summaryId : undefined,
        'aria-labelledby': tracker.hasLabel ? tracker.labelId : undefined,
        'data-activatable': onActivate === undefined ? undefined : '',
        'data-grouped': groups.length < tracker.items.length ? '' : undefined,
        'data-part': 'bar',
        role: 'grid',
      })}
    >
      <div ref={row} data-part="row" data-part-row="" role="row">
        {groups.map((group, index) => (
          <TrackerCell
            key={group.key}
            group={group}
            name={trackerName(group, t as TrackerWords)}
            tabIndex={index === 0 ? 0 : -1}
            onActivate={activate}
          />
        ))}
      </div>
    </div>
  );
}
