import { Amount } from '@slotted/react/amount';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const LINES = [
  { label: 'Opening balance', value: 18400 },
  { label: 'Supplier credit note', value: -2150.75 },
  { label: 'Closing balance', value: 16249.25 },
];

export default function AmountAccounting() {
  return (
    <Stack gap={2}>
      {LINES.map((line) => (
        <Inline key={line.label} justify="between" align="baseline">
          <Text>{line.label}</Text>
          <Amount value={line.value} currency="USD" currencySign="accounting" />
        </Inline>
      ))}
    </Stack>
  );
}
