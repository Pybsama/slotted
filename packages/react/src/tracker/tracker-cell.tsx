import type { TrackerGroup } from '@slotted/core/tracker';
import type { KeyboardEvent } from 'react';

import { Tooltip, TooltipContent, TooltipLayer, TooltipTrigger } from '../tooltip';

const ACTIVATE_KEYS = new Set(['Enter', ' ']);

interface TrackerCellProps {
  group: TrackerGroup;
  name: string;
  tabIndex: number;
  onActivate: ((group: TrackerGroup) => void) | undefined;
}

/**
 * One block: a grid cell named by its tooltip, so a pointer and a screen
 * reader meet the same words. Activatable, it answers a press, Enter and
 * Space.
 */
export function TrackerCell({ group, name, onActivate, tabIndex }: TrackerCellProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (onActivate === undefined || !ACTIVATE_KEYS.has(event.key)) return;

    event.preventDefault();
    onActivate(group);
  }

  return (
    <Tooltip describes="label" closeOnPress={false}>
      <TooltipTrigger
        render={(props) => (
          <div
            {...props}
            data-part="cell"
            data-part-cell=""
            data-status={group.status}
            role="gridcell"
            tabIndex={tabIndex}
            onClick={onActivate === undefined ? undefined : () => onActivate(group)}
            onKeyDown={handleKeyDown}
          />
        )}
      />
      <TooltipLayer>
        <TooltipContent>{name}</TooltipContent>
      </TooltipLayer>
    </Tooltip>
  );
}
