import { useEffect, useState } from 'react';

import { Inline } from '@slotted/react/inline';
import { RollingNumber } from '@slotted/react/rolling-number';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* A feed that reports every two seconds. */
const STEPS = [3, 7, 12, 5, 9];

/** The units picked after a number of reports. */
function pickedAfter(reports: number) {
  return (
    4_812 +
    Array.from({ length: reports }, (_, report) => STEPS[report % STEPS.length]!).reduce(
      (sum, step) => sum + step,
      0,
    )
  );
}

export default function RollingNumberKpi() {
  const [reports, setReports] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setReports((current) => current + 1), 2_000);

    return () => clearInterval(timer);
  }, []);

  const picked = pickedAfter(reports);

  return (
    <Stack gap={2}>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>Units picked this shift</Text>
        <RollingNumber value={picked} />
      </Inline>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>Reports received</Text>
        <RollingNumber value={reports} />
      </Inline>
    </Stack>
  );
}
