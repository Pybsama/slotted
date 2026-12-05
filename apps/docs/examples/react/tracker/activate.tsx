import { useState } from 'react';

import { Stack } from '@slotted/react/stack';
import { Tracker, TrackerBar, TrackerHeader, TrackerLabel } from '@slotted/react/tracker';
import type { TrackerItem } from '@slotted/react/tracker';
import { Text } from '@slotted/react/typography';

const HISTORY = 'sssssssswsssssssssdssssssssmsss';
const STATUS = { s: 'success', w: 'warning', d: 'danger', m: 'info' } as const;
const DETAILS: Record<number, string> = {
  8: 'Degraded 22 min: payment provider timeouts',
  18: 'Down 12 min: database failover',
  27: 'Maintenance 2 h: card network upgrade',
};

const DAYS: TrackerItem[] = [...HISTORY].map((code, index) => ({
  key: String(index),
  status: STATUS[code as keyof typeof STATUS],
  label: `Nov ${index + 1}`,
  detail: DETAILS[index],
}));

/* Pressing a block, or Enter on it, opens what happened that day. */
export default function TrackerActivate() {
  const [selected, setSelected] = useState<readonly TrackerItem[]>([]);
  const day = selected[0];

  return (
    <Stack gap={4}>
      <Tracker items={DAYS} onActivate={setSelected}>
        <TrackerHeader>
          <TrackerLabel>Payments</TrackerLabel>
        </TrackerHeader>
        <TrackerBar />
      </Tracker>
      <Text tone="muted">
        {day === undefined
          ? 'Select a day to see its incidents.'
          : `${day.label}: ${day.detail ?? 'No incidents'}`}
      </Text>
    </Stack>
  );
}
