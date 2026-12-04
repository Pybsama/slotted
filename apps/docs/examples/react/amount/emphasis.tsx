import { Amount } from '@slotted/react/amount';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function AmountEmphasis() {
  return (
    <Stack gap={1}>
      <Text size="sm" tone="muted">
        Available balance
      </Text>
      <Amount value={128406.9} currency="USD" size="xl" emphasis="integer" />
    </Stack>
  );
}
