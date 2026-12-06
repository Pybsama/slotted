import { ScrollWheel, ScrollWheelColumn } from '@slotted/react/scroll-wheel';

const BOOKED = new Set(['09:30', '10:30', '11:00', '13:30']);
const SLOTS = Array.from({ length: 16 }, (_, at) => {
  const minutes = 8 * 60 + at * 30;
  const label = `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

  return { disabled: BOOKED.has(label), label, value: label };
});

export default function ScrollWheelDisabledOptions() {
  return (
    <ScrollWheel aria-label="Dock appointment">
      <ScrollWheelColumn aria-label="Dock 3 slot" defaultValue="10:00" options={SLOTS} />
    </ScrollWheel>
  );
}
