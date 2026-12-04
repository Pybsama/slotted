import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { Amount } from '@slotted/react/amount';
import { SlottedProvider } from '@slotted/react/i18n';
import { Inline } from '@slotted/react/inline';
import { Sensitive } from '@slotted/react/sensitive';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* The buttons' names and "Value hidden" come from the catalog of the locale in force, registered with it. */
export default function SensitiveLocale() {
  return (
    <Stack gap={2}>
      <Inline justify="between" align="baseline" gap={4}>
        <Text tone="muted">en-US</Text>
        <Sensitive label="balance">
          <Amount value={1480.5} currency="USD" />
        </Sensitive>
      </Inline>
      <Inline justify="between" align="baseline" gap={4}>
        <Text tone="muted">pt-BR</Text>
        <SlottedProvider locale="pt-BR" catalogs={{ 'pt-BR': PT_BR }}>
          <Sensitive lang="pt-BR" label="saldo">
            <Amount value={1480.5} currency="BRL" />
          </Sensitive>
        </SlottedProvider>
      </Inline>
    </Stack>
  );
}
