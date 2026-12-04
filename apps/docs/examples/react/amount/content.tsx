import { Amount } from '@slotted/react/amount';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function AmountContent() {
  return (
    <Stack gap={2}>
      <Inline justify="between" align="baseline">
        <Text>Group consolidated revenue</Text>
        <Amount value={987654321012.34} currency="USD" />
      </Inline>
      <Inline justify="between" align="baseline">
        <Text>Unit price of a fastener</Text>
        <Amount value={0.0042} currency="USD" fractionDigits={4} />
      </Inline>
      <Inline justify="between" align="baseline">
        <Text>Refund not yet issued</Text>
        <Amount value={null} currency="USD" placeholder="—" />
      </Inline>
    </Stack>
  );
}
