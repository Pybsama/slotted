import { inheritDefaults } from '@slotted/core';
import { createContext, useContext } from 'react';

import type { AmountDefaults, AmountDefaultsProviderProps } from './amount.types';

const FALLBACK: AmountDefaults = {
  currency: undefined,
  unit: 'major',
  currencyDisplay: 'symbol',
  signDisplay: 'auto',
  currencySign: 'standard',
  notation: 'standard',
  compactDisplay: 'short',
  goodWhen: 'none',
  emphasis: 'none',
  size: 'inherit',
};

const AmountDefaultsContext = createContext<AmountDefaults>(FALLBACK);

/** What a sum draws here before it states anything of its own. */
export function useAmountDefaults(): AmountDefaults {
  return useContext(AmountDefaultsContext);
}

/**
 * An application states once the currency it keeps its books in, the unit
 * its ledger stores, and how its sums are drawn. A sum that states any of
 * them itself still wins, and a nested provider overrides only what it names.
 */
export function AmountDefaultsProvider({ children, ...defaults }: AmountDefaultsProviderProps) {
  const value = inheritDefaults(useAmountDefaults(), FALLBACK, defaults);

  return <AmountDefaultsContext.Provider value={value}>{children}</AmountDefaultsContext.Provider>;
}
