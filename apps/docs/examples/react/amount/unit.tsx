import { Amount } from '@slotted/react/amount';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* The ledger stores integers of the minor unit, so no sum goes through a float. */
const ENTRIES = [
  { label: 'Order SO-10421', cents: 124000, currency: 'BRL' },
  { label: 'Order SO-10422', cents: 86050, currency: 'BRL' },
  { label: 'Tokyo pop-up', cents: 52000, currency: 'JPY' },
];

export default function AmountUnit() {
  return (
    <Stack gap={2}>
      {ENTRIES.map((entry) => (
        <Inline key={entry.label} justify="between" align="baseline">
          <Text>{entry.label}</Text>
          <Amount value={entry.cents} unit="minor" currency={entry.currency} />
        </Inline>
      ))}
    </Stack>
  );
}
