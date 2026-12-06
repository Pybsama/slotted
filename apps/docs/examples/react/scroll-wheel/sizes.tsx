import { Inline } from '@slotted/react/inline';
import { ScrollWheel, ScrollWheelColumn } from '@slotted/react/scroll-wheel';

const QUANTITIES = Array.from({ length: 20 }, (_, at) => ({
  label: `${at + 1} pallets`,
  value: String(at + 1),
}));

export default function ScrollWheelSizes() {
  return (
    <Inline align="center" gap={6}>
      <ScrollWheel aria-label="Small" size="sm">
        <ScrollWheelColumn aria-label="Pallets" defaultValue="4" options={QUANTITIES} />
      </ScrollWheel>
      <ScrollWheel aria-label="Medium">
        <ScrollWheelColumn aria-label="Pallets" defaultValue="4" options={QUANTITIES} />
      </ScrollWheel>
      <ScrollWheel aria-label="Large" size="lg">
        <ScrollWheelColumn aria-label="Pallets" defaultValue="4" options={QUANTITIES} />
      </ScrollWheel>
    </Inline>
  );
}
