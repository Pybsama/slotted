import { Amount } from '@slotted/react/amount';
import { Text } from '@slotted/react/typography';

export default function AmountBasic() {
  return (
    <Text>
      Invoice INV-2041 for Ernst Handel comes to <Amount value={3410.25} currency="USD" /> and is
      due on March 14.
    </Text>
  );
}
