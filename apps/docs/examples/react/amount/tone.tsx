import { Amount } from '@slotted/react/amount';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function AmountTone() {
  return (
    <Stack gap={2}>
      <Inline justify="between" align="baseline">
        <Text>Revenue against last month</Text>
        <Amount value={18240} currency="USD" signDisplay="exceptZero" goodWhen="up" />
      </Inline>
      <Inline justify="between" align="baseline">
        <Text>Shipping costs against last month</Text>
        <Amount value={3120.4} currency="USD" signDisplay="exceptZero" goodWhen="down" />
      </Inline>
      <Inline justify="between" align="baseline">
        <Text>Returns against last month</Text>
        <Amount value={-940} currency="USD" signDisplay="exceptZero" goodWhen="down" />
      </Inline>
    </Stack>
  );
}
