import { ScrollWheel, ScrollWheelColumn, ScrollWheelSeparator } from '@slotted/react/scroll-wheel';

const HOURS = Array.from({ length: 12 }, (_, at) => ({
  label: String(at + 1),
  value: String(at + 1),
}));
const MINUTES = Array.from({ length: 12 }, (_, at) => {
  const label = String(at * 5).padStart(2, '0');

  return { label, value: label };
});
const PERIODS = [
  { label: 'AM', value: 'am' },
  { label: 'PM', value: 'pm' },
];

export default function ScrollWheelTime12() {
  return (
    <ScrollWheel aria-label="Pickup time">
      <ScrollWheelColumn aria-label="Hour" defaultValue="4" loop name="hour" options={HOURS} />
      <ScrollWheelSeparator>:</ScrollWheelSeparator>
      <ScrollWheelColumn
        aria-label="Minute"
        defaultValue="30"
        loop
        name="minute"
        options={MINUTES}
      />
      <ScrollWheelColumn aria-label="Period" defaultValue="pm" name="period" options={PERIODS} />
    </ScrollWheel>
  );
}
