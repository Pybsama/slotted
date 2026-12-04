import { Inline } from '@slotted/react/inline';
import { Sensitive } from '@slotted/react/sensitive';
import { Text } from '@slotted/react/typography';

/* Revealed, the code hides itself again after five seconds. */
export default function SensitiveTimeout() {
  return (
    <Inline justify="between" align="baseline" gap={4}>
      <Text>Gate PIN, Reno dock 4</Text>
      <Sensitive label="gate PIN" hideAfter={5_000}>
        902114
      </Sensitive>
    </Inline>
  );
}
