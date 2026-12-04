import { Inline } from '@slotted/react/inline';
import { Sensitive, SensitiveDefaultsProvider } from '@slotted/react/sensitive';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* The vault hides every secret after ten seconds; the recovery code is shown only while held. */
export default function SensitiveDefaults() {
  return (
    <SensitiveDefaultsProvider hideAfter={10_000}>
      <Stack gap={2}>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>SFTP password</Text>
          <Sensitive label="SFTP password">Kx7!pq2Lw</Sensitive>
        </Inline>
        <Inline justify="between" align="baseline" gap={4}>
          <Text>Recovery code</Text>
          <Sensitive label="recovery code" reveal="hold">
            8F2K-QM4T-77ZD
          </Sensitive>
        </Inline>
      </Stack>
    </SensitiveDefaultsProvider>
  );
}
