import { Amount } from '@slotted/react/amount';
import { SlottedProvider } from '@slotted/react/i18n';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* One order total in four storefronts: the locale decides the separators and the currency side. */
const STOREFRONTS = [
  { locale: 'en-US', label: 'United States', currency: 'USD' },
  { locale: 'pt-BR', label: 'Brazil', currency: 'BRL' },
  { locale: 'de-DE', label: 'Germany', currency: 'EUR' },
  { locale: 'ar-EG', label: 'Egypt', currency: 'EGP' },
];

export default function AmountLocale() {
  return (
    <Stack gap={2}>
      {STOREFRONTS.map((store) => (
        <Inline key={store.locale} justify="between" align="baseline">
          <Text>{store.label}</Text>
          <SlottedProvider locale={store.locale}>
            <Amount value={-1234.5} currency={store.currency} lang={store.locale} />
          </SlottedProvider>
        </Inline>
      ))}
    </Stack>
  );
}
