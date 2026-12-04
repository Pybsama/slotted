import { Inline } from '@slotted/react/inline';
import { Sensitive } from '@slotted/react/sensitive';
import { Text } from '@slotted/react/typography';

/* Shown only while the mosaic is held: by pointer, or by Space or Enter. */
export default function SensitiveHold() {
  return (
    <Inline justify="between" align="baseline" gap={4}>
      <Text>Warehouse alarm code</Text>
      <Sensitive label="alarm code" reveal="hold">
        4471-09
      </Sensitive>
    </Inline>
  );
}
