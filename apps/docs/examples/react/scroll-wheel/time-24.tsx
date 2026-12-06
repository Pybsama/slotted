import { useState } from 'react';

import { ScrollWheel, ScrollWheelColumn, ScrollWheelSeparator } from '@slotted/react/scroll-wheel';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const HOURS = Array.from({ length: 24 }, (_, hour) => {
  const label = String(hour).padStart(2, '0');

  return { label, value: label };
});
const MINUTES = Array.from({ length: 60 }, (_, minute) => {
  const label = String(minute).padStart(2, '0');

  return { label, value: label };
});

export default function ScrollWheelTime24() {
  const [hour, setHour] = useState('09');
  const [minute, setMinute] = useState('41');

  return (
    <Stack align="center" gap={3}>
      <ScrollWheel aria-label="Departure time">
        <ScrollWheelColumn aria-label="Hour" options={HOURS} value={hour} onValueChange={setHour} />
        <ScrollWheelSeparator>:</ScrollWheelSeparator>
        <ScrollWheelColumn
          aria-label="Minute"
          loop
          options={MINUTES}
          value={minute}
          onValueChange={setMinute}
        />
      </ScrollWheel>
      <Text size="sm" tone="muted">
        Truck 14 departs Reno at {hour}:{minute}
      </Text>
    </Stack>
  );
}
