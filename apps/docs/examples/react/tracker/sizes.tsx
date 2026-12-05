import { Stack } from '@slotted/react/stack';
import { Tracker, TrackerBar, TrackerHeader, TrackerLabel } from '@slotted/react/tracker';
import type { TrackerItem } from '@slotted/react/tracker';

const HISTORY = 'sssssssswsssssssssdssssssssmsss';
const STATUS = { s: 'success', w: 'warning', d: 'danger', m: 'info' } as const;

const DAYS: TrackerItem[] = [...HISTORY].map((code, index) => ({
  key: String(index),
  status: STATUS[code as keyof typeof STATUS],
  label: `Nov ${index + 1}`,
}));

export default function TrackerSizes() {
  return (
    <Stack gap={6}>
      <Tracker items={DAYS} size="sm">
        <TrackerHeader>
          <TrackerLabel>Small, in a table row</TrackerLabel>
        </TrackerHeader>
        <TrackerBar />
      </Tracker>
      <Tracker items={DAYS} size="md">
        <TrackerHeader>
          <TrackerLabel>Medium, in a card</TrackerLabel>
        </TrackerHeader>
        <TrackerBar />
      </Tracker>
      <Tracker items={DAYS} size="lg">
        <TrackerHeader>
          <TrackerLabel>Large, on a status page</TrackerLabel>
        </TrackerHeader>
        <TrackerBar />
      </Tracker>
    </Stack>
  );
}
