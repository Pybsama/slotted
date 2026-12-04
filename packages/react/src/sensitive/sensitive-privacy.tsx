import { createContext, useContext, useState } from 'react';

import type { SensitivePrivacy, SensitivePrivacyProviderProps } from './sensitive.types';

/** Without a provider every value starts hidden, and there is no switch to change it. */
const HIDDEN: SensitivePrivacy = { hidden: true, setHidden: () => {} };

const SensitivePrivacyContext = createContext<SensitivePrivacy>(HIDDEN);

/** The privacy mode in force, for a switch that hides or shows every value at once. */
export function useSensitivePrivacy(): SensitivePrivacy {
  return useContext(SensitivePrivacyContext);
}

/**
 * One switch for every sensitive value inside, as a banking app's eye hides
 * every balance. Turning it resets each value to the mode; a value revealed
 * on its own stays so until the mode changes again. Keeping the choice
 * between visits is the application's: it owns `hidden` and stores it.
 */
export function SensitivePrivacyProvider({
  children,
  defaultHidden = true,
  hidden,
  onHiddenChange,
}: SensitivePrivacyProviderProps) {
  const [own, setOwn] = useState(defaultHidden);

  const value: SensitivePrivacy = {
    hidden: hidden ?? own,
    setHidden: (next) => {
      if (hidden === undefined) setOwn(next);
      onHiddenChange?.(next);
    },
  };

  return (
    <SensitivePrivacyContext.Provider value={value}>{children}</SensitivePrivacyContext.Provider>
  );
}
