import { Stack } from '@slotted/react/stack';
import {
  Tracker,
  TrackerBar,
  TrackerDefaultsProvider,
  TrackerHeader,
  TrackerLabel,
  trackerShare,
  TrackerSummary,
} from '@slotted/react/tracker';
import type { TrackerItem } from '@slotted/react/tracker';

const STATUS = { s: 'success', w: 'warning', d: 'danger', m: 'info' } as const;
const PERCENT = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 });

const SERVICES = [
  { id: 'storefront', name: 'Storefront', history: 'ssssssssssssssssssssssssssssss' },
  { id: 'checkout', name: 'Checkout', history: 'sssssssswssssssssssssssssdssss' },
  { id: 'warehouse', name: 'Warehouse API', history: 'ssssssssssssmsssssssssssssssss' },
].map((service) => {
  const days: TrackerItem[] = [...service.history].map((code, index) => ({
    key: String(index),
    status: STATUS[code as keyof typeof STATUS],
    label: `Nov ${index + 1}`,
  }));

  return { ...service, days, uptime: PERCENT.format(trackerShare(days) ?? 0) };
});

/* The status page draws every service small, once. */
export default function TrackerDefaults() {
  return (
    <TrackerDefaultsProvider size="sm">
      <Stack gap={5}>
        {SERVICES.map((service) => (
          <Tracker key={service.id} items={service.days}>
            <TrackerHeader>
              <TrackerLabel>{service.name}</TrackerLabel>
              <TrackerSummary>{service.uptime}</TrackerSummary>
            </TrackerHeader>
            <TrackerBar />
          </Tracker>
        ))}
      </Stack>
    </TrackerDefaultsProvider>
  );
}
