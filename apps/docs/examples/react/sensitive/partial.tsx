import { Inline } from '@slotted/react/inline';
import { Sensitive } from '@slotted/react/sensitive';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* Only the part that identifies the record is covered; the rest stays readable. */
export default function SensitivePartial() {
  return (
    <Stack gap={2}>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>Corporate card</Text>
        <Text>
          <Sensitive label="card number">4242 4242 4242</Sensitive> 4242
        </Text>
      </Inline>
      <Inline justify="between" align="baseline" gap={4}>
        <Text>Live secret key</Text>
        <Text>
          <code>
            sk_live_<Sensitive label="live secret key">51HxQ2eLkd83JsPq0Z</Sensitive>
          </code>
        </Text>
      </Inline>
    </Stack>
  );
}
