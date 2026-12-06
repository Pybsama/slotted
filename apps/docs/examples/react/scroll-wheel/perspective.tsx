import { ScrollWheel, ScrollWheelColumn, ScrollWheelSeparator } from '@slotted/react/scroll-wheel';

const HOURS = Array.from({ length: 24 }, (_, hour) => {
  const label = String(hour).padStart(2, '0');

  return { label, value: label };
});
const MINUTES = Array.from({ length: 60 }, (_, minute) => {
  const label = String(minute).padStart(2, '0');

  return { label, value: label };
});

export default function ScrollWheelPerspective() {
  return (
    <ScrollWheel aria-label="Alarm" perspective size="lg">
      <ScrollWheelColumn aria-label="Hour" defaultValue="06" loop options={HOURS} />
      <ScrollWheelSeparator>:</ScrollWheelSeparator>
      <ScrollWheelColumn aria-label="Minute" defaultValue="30" loop options={MINUTES} />
    </ScrollWheel>
  );
}
