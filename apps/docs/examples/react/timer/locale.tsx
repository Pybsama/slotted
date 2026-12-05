import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { SlottedProvider } from '@slotted/react/i18n';
import { Stack } from '@slotted/react/stack';
import { Timer } from '@slotted/react/timer';

const NOW = Date.now();

/* The words and the digits come from the locale in force. */
export default function TimerLocale() {
  return (
    <SlottedProvider locale="pt-BR" catalogs={{ 'pt-BR': PT_BR }}>
      <Stack gap={2} lang="pt-BR">
        <Timer deadline={NOW + 252_000} format="words" />
        <Timer deadline={NOW - 725_000} format="words" />
      </Stack>
    </SlottedProvider>
  );
}
