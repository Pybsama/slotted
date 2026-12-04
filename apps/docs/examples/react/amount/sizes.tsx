import { Amount } from '@slotted/react/amount';
import { Stack } from '@slotted/react/stack';

const SIZES = ['sm', 'md', 'lg', 'xl'] as const;

export default function AmountSizes() {
  return (
    <Stack gap={3}>
      {SIZES.map((size) => (
        <Amount key={size} value={2099.32} currency="USD" size={size} />
      ))}
    </Stack>
  );
}
