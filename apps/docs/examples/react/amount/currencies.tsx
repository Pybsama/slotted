import { Amount } from '@slotted/react/amount';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

/* Each currency keeps the minor units ISO 4217 gives it: no cents in yen, three places in dinar. */
const PRICES = [
  { market: 'Brazil', currency: 'BRL', price: 189.9 },
  { market: 'United States', currency: 'USD', price: 34.5 },
  { market: 'Japan', currency: 'JPY', price: 5200 },
  { market: 'Bahrain', currency: 'BHD', price: 13.125 },
  { market: 'Germany', currency: 'EUR', price: 31.9 },
];

export default function AmountCurrencies() {
  return (
    <Stack gap={2}>
      {PRICES.map((row) => (
        <Inline key={row.currency} justify="between" align="baseline">
          <Text>{row.market}</Text>
          <Amount value={row.price} currency={row.currency} />
        </Inline>
      ))}
    </Stack>
  );
}
