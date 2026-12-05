import {
  Tracker,
  TrackerBar,
  TrackerHeader,
  TrackerLabel,
  TrackerLegend,
  trackerShare,
  TrackerSummary,
} from '@slotted/react/tracker';
import type { TrackerItem } from '@slotted/react/tracker';

/* One letter per day, oldest first: s no issues, w degraded, d down, m maintenance. */
const HISTORY =
  'ssssssssssssssssssssssswwsssssssssssssssssssssssssssssssssdssssssssssssmsssssssssssswsssss';
const STATUS = { s: 'success', w: 'warning', d: 'danger', m: 'info' } as const;
const DETAILS: Record<number, string> = {
  23: 'Degraded 41 min',
  24: 'Degraded 8 min',
  58: 'Down 12 min',
  71: 'Maintenance 2 h',
  84: 'Degraded 19 min',
};
const FIRST_DAY = Date.UTC(2026, 8, 6);
const DAY = 86_400_000;
const LABEL = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

const DAYS: TrackerItem[] = [...HISTORY].map((code, index) => ({
  key: String(index),
  status: STATUS[code as keyof typeof STATUS],
  label: LABEL.format(FIRST_DAY + index * DAY),
  detail: DETAILS[index],
}));
const UPTIME = new Intl.NumberFormat('en-US', {
  style: 'percent',
  maximumFractionDigits: 1,
}).format(trackerShare(DAYS) ?? 0);

/* A 240 pixel card has room for fewer blocks than days: each block stands for three days and shows the worst. */
export default function TrackerNarrow() {
  return (
    <Tracker items={DAYS} style={{ maxInlineSize: 240 }}>
      <TrackerHeader>
        <TrackerLabel>Orders API</TrackerLabel>
        <TrackerSummary>{UPTIME} uptime</TrackerSummary>
      </TrackerHeader>
      <TrackerBar />
      <TrackerLegend start="90 days ago" end="Today" />
    </Tracker>
  );
}
