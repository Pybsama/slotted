import { Inline } from '@slotted/react/inline';
import { Sensitive } from '@slotted/react/sensitive';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* The mosaic is drawn in the ink of the text around it, so a toned figure keeps its tone hidden. */
export default function SensitiveTone() {
  return (
    <Stack gap={2}>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>Overdue invoices</Text>
        <Text tone="danger">
          <Sensitive label="overdue total">$18,240.00</Sensitive>
        </Text>
      </Inline>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>Collected this month</Text>
        <Text tone="success">
          <Sensitive label="collected total">$96,410.55</Sensitive>
        </Text>
      </Inline>
    </Stack>
  );
}
