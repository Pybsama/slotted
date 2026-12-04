import { SlottedProvider } from '@slotted/react/i18n';
import { Inline } from '@slotted/react/inline';
import { RelativeTime } from '@slotted/react/relative-time';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useSyncExternalStore } from 'react';

const LOADED = Date.now();
/* The server and the hydrating browser draw from one fixed clock; the browser then moves to its own. */
const SERVER_CLOCK = Date.UTC(2026, 0, 1);
const subscribe = () => () => {};
const HOUR = 3_600_000;

/* The same three instants in four languages: the words, the digits and "yesterday" are the locale's. */
const LOCALES = ['en-US', 'pt-BR', 'de-DE', 'ar-EG'];

export default function RelativeTimeLocale() {
  const now = useSyncExternalStore(
    subscribe,
    () => LOADED,
    () => SERVER_CLOCK,
  );

  const INSTANTS = [now - 3 * HOUR, now - 26 * HOUR, now + 2 * 24 * HOUR];

  return (
    <Stack gap={2}>
      {LOCALES.map((locale) => (
        <Inline key={locale} justify="between" align="baseline" gap={4}>
          <Text tone="muted">{locale}</Text>
          <SlottedProvider locale={locale}>
            <Inline gap={3} lang={locale}>
              {INSTANTS.map((instant) => (
                <RelativeTime key={instant} value={instant} />
              ))}
            </Inline>
          </SlottedProvider>
        </Inline>
      ))}
    </Stack>
  );
}
