import type { PartialMessages, PhoneFieldMessages } from '@slotted/core/i18n';
import type { CountryCode } from '@slotted/core/phone';
import type { ChangeRequest } from '@slotted/core/state';

import type { TextFieldProps } from '../text-field';

export interface PhoneFieldProps extends Omit<
  TextFieldProps,
  | 'defaultRevealed'
  | 'defaultValue'
  | 'mask'
  | 'maskGuide'
  | 'maskValue'
  | 'messages'
  | 'onRevealedChange'
  | 'onValueChange'
  | 'revealable'
  | 'revealed'
  | 'start'
  | 'value'
> {
  /** The number in E.164 (`+5511987654321`); present means the consumer owns it. Empty for no number. */
  value?: string | undefined;
  /** The number the field starts from, in E.164. Its calling code also sets the starting country. */
  defaultValue?: string | undefined;
  /** Asked for each change of the number, in E.164, with its reason and `cancel()`. */
  onValueChange?: ((value: string, request: ChangeRequest<string>) => void) | undefined;
  /** The country in force, ISO 3166-1 alpha-2; present means the consumer owns it. */
  country?: CountryCode | undefined;
  /** The country the field starts in. Defaults to the region of the locale in force, else `US`. */
  defaultCountry?: CountryCode | undefined;
  /** Asked when the reader picks a country, or a pasted number moves the field to its country. */
  onCountryChange?:
    ((country: CountryCode, request: ChangeRequest<CountryCode>) => void) | undefined;
  /** The countries the list offers, by ISO code. Every country the numbering plans know when unset. */
  countries?: readonly string[] | undefined;
  /** Countries put first in the list, under their own heading, in the order given. */
  preferredCountries?: readonly string[] | undefined;
  /**
   * An SVG string per ISO code, drawn as the flag: `import * as flags from
   * 'country-flag-icons/string/3x2'`, or only the countries a product
   * offers. The strings are inserted as markup, so they come from the
   * product's own bundle. Without them the ISO code stands in the flag's place.
   */
  flags?: Readonly<Partial<Record<string, string>>> | undefined;
  /** The language country names are written and searched in. Defaults to the language in force. */
  locale?: string | undefined;
  /** Words laid over the catalog of the language in force, key by key. */
  messages?: PartialMessages<PhoneFieldMessages> | undefined;
}
