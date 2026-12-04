import type { ComponentPropsWithRef, ReactNode } from 'react';

import type { CurrencyDisplay, CurrencyUnit } from '@slotted/core/currency';

export type AmountSize = 'inherit' | 'sm' | 'md' | 'lg' | 'xl';
export type AmountEmphasis = 'none' | 'integer';
export type AmountGoodWhen = 'none' | 'up' | 'down';
export type AmountSignDisplay = 'auto' | 'always' | 'exceptZero' | 'negative' | 'never';
export type AmountCurrencySign = 'standard' | 'accounting';
export type AmountNotation = 'standard' | 'compact';
export type AmountCompactDisplay = 'short' | 'long';

/** What an application decides once for every sum it draws. */
export interface AmountDefaults {
  /** An ISO 4217 code. A sum with no currency of its own and none here is an error. */
  currency: string | undefined;
  unit: CurrencyUnit;
  currencyDisplay: CurrencyDisplay;
  signDisplay: AmountSignDisplay;
  currencySign: AmountCurrencySign;
  notation: AmountNotation;
  compactDisplay: AmountCompactDisplay;
  goodWhen: AmountGoodWhen;
  emphasis: AmountEmphasis;
  size: AmountSize;
}

export interface AmountDefaultsProviderProps extends Partial<AmountDefaults> {
  children?: ReactNode;
}

/** What `render` receives: the native props of the root with the family's own attributes. */
export type AmountRootProps = Omit<ComponentPropsWithRef<'data'>, 'value'> & {
  value?: string | undefined;
  'data-ui': 'amount';
  'data-part': 'root';
};

export interface AmountProps extends Omit<
  ComponentPropsWithRef<'data'>,
  'value' | 'children' | 'placeholder'
> {
  /** The sum, in `unit`. `null` draws `placeholder`, and the root keeps its place. */
  value: number | null;
  /** An ISO 4217 code: `BRL`, `USD`, `JPY`. Defaults to the provider's. */
  currency?: string | undefined;
  /** `minor` reads `value` as an integer of the currency's minor unit: `1234` is 12.34 BRL. */
  unit?: CurrencyUnit | undefined;
  currencyDisplay?: CurrencyDisplay | undefined;
  signDisplay?: AmountSignDisplay | undefined;
  /** `accounting` writes a negative in parentheses where the locale does. */
  currencySign?: AmountCurrencySign | undefined;
  notation?: AmountNotation | undefined;
  compactDisplay?: AmountCompactDisplay | undefined;
  /** Overrides the currency's minor units, for a unit price. */
  fractionDigits?: number | undefined;
  /**
   * The fraction digits of the column this sum stands in. A sum with fewer
   * reserves the separator and zeros it lacks, invisibly, so the separators
   * of the column line up.
   */
  alignFraction?: number | undefined;
  /** Which way is good news: a rise draws `success` under `up`. `none` draws no tone. */
  goodWhen?: AmountGoodWhen | undefined;
  /** `integer` draws the currency, the separator and the cents a step down. */
  emphasis?: AmountEmphasis | undefined;
  size?: AmountSize | undefined;
  /** Drawn when `value` is `null`: the application's own mark, such as `—`. */
  placeholder?: ReactNode;
  render?: ((props: AmountRootProps) => ReactNode) | undefined;
}
