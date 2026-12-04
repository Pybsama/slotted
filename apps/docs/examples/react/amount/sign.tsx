import { Amount } from '@slotted/react/amount';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const CHANGES = [
  { label: 'Freight refund', value: 120 },
  { label: 'Card fee', value: -4.35 },
  { label: 'Rounding', value: 0 },
];

export default function AmountSign() {
  return (
    <Stack gap={2}>
      {CHANGES.map((change) => (
        <Inline key={change.label} justify="between" align="baseline">
          <Text>{change.label}</Text>
          <Amount value={change.value} currency="USD" signDisplay="exceptZero" />
        </Inline>
      ))}
    </Stack>
  );
}
