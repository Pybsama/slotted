import { Amount, AmountDefaultsProvider } from '@slotted/react/amount';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* The application keeps its books in BRL cents; every sum below states only its value. */
export default function AmountDefaults() {
  return (
    <AmountDefaultsProvider currency="BRL" unit="minor" emphasis="integer">
      <Stack gap={2}>
        <Inline justify="between" align="baseline">
          <Text>Subtotal</Text>
          <Amount value={124000} />
        </Inline>
        <Inline justify="between" align="baseline">
          <Text>Freight</Text>
          <Amount value={3890} />
        </Inline>
        <Inline justify="between" align="baseline">
          <Text weight="semibold">Total</Text>
          <Amount value={127890} size="lg" />
        </Inline>
      </Stack>
    </AmountDefaultsProvider>
  );
}
