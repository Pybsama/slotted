import {
  AsYouType,
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
  validatePhoneNumberLength,
} from 'libphonenumber-js';
import type { CountryCode } from 'libphonenumber-js';

import { defineTextMask } from '../mask/text-mask';
import type { TextMask } from '../mask/text-mask';

export type { CountryCode } from 'libphonenumber-js';

/** One country a phone number may belong to, named in the language in force. */
export interface PhoneCountry {
  /** ISO 3166-1 alpha-2, upper case: `BR`. */
  readonly code: CountryCode;
  /** The calling code without its plus: `55`. */
  readonly dial: string;
  /** The country's name in the locale: `Brasil` under pt-BR. */
  readonly name: string;
}

/** Where a number stands: nothing typed, too few digits, a length the plan allows, a real number, neither. */
export type PhoneValidity = 'empty' | 'incomplete' | 'possible' | 'valid' | 'invalid';

/** The longest national number the numbering plans hold, in digits (ITU-T E.164 allows 15 with the code). */
const MAX_NATIONAL_DIGITS = 15;

const D = /\d/;

/** Every country the metadata knows, named and sorted in the locale; `only` keeps a subset in that order of names. */
export function phoneCountries(locale: string, only?: readonly string[]): PhoneCountry[] {
  const names = new Intl.DisplayNames([locale], { type: 'region' });
  const allowed = only === undefined ? null : new Set(only.map((code) => code.toUpperCase()));
  const collator = new Intl.Collator(locale);

  return getCountries()
    .filter((code) => allowed === null || allowed.has(code))
    .map((code) => ({ code, dial: getCountryCallingCode(code), name: names.of(code) ?? code }))
    .sort((a, b) => collator.compare(a.name, b.name));
}

/** The countries a reader is likeliest to pick, in the order given, then the rest. */
export function splitPreferred(
  countries: readonly PhoneCountry[],
  preferred: readonly string[],
): { preferred: PhoneCountry[]; rest: PhoneCountry[] } {
  const wanted = preferred.map((code) => code.toUpperCase());
  const top = wanted.flatMap((code) => countries.filter((country) => country.code === code));

  return { preferred: top, rest: countries.filter((country) => !wanted.includes(country.code)) };
}

/** The locale's region when the metadata knows it (`pt-BR` → `BR`, `en` → `US`), else the fallback. */
export function countryOfLocale(locale: string, fallback: CountryCode = 'US'): CountryCode {
  const region = new Intl.Locale(locale).maximize().region;
  const known = getCountries() as readonly string[];

  return region !== undefined && known.includes(region) ? (region as CountryCode) : fallback;
}

/** The number in E.164 (`+5511987654321`) from a country and its national digits; empty for no digits. */
export function toE164(country: CountryCode, national: string): string {
  const digits = national.replace(/\D/g, '');
  if (digits === '') return '';

  return (
    parsePhoneNumberFromString(digits, country)?.number ??
    `+${getCountryCallingCode(country)}${digits}`
  );
}

/**
 * The country and national digits of a number in E.164 or typed with its code
 * (`+55 11 98765-4321`, `0055 11 …`). The digits are the ones dialled inside
 * the country, trunk prefix included (`020 7946 0958` from `+44 20 7946 0958`),
 * which is the form the country's mask formats. A number whose code several countries
 * share takes the one its digits belong to, or `fallback` when it is one of them.
 */
export function splitInternational(
  text: string,
  fallback?: CountryCode,
): { country: CountryCode; national: string } | null {
  const trimmed = text.trim().replace(/^00/, '+');
  if (!trimmed.startsWith('+')) return null;

  const parsed = parsePhoneNumberFromString(trimmed);
  if (parsed === undefined) return null;

  const shared =
    fallback !== undefined && getCountryCallingCode(fallback) === parsed.countryCallingCode;
  const country = parsed.country ?? (shared ? fallback : undefined);
  if (country === undefined) return null;

  return { country, national: parsed.formatNational().replace(/\D/g, '') };
}

/** Where an E.164 number stands, for the field to say before a form is sent. */
export function phoneValidity(value: string, country?: CountryCode): PhoneValidity {
  if (value === '') return 'empty';

  if (validatePhoneNumberLength(value, country) === 'TOO_SHORT') return 'incomplete';

  const parsed = parsePhoneNumberFromString(value, country);
  if (parsed?.isValid() === true) return 'valid';
  if (parsed?.isPossible() === true) return 'possible';

  return 'invalid';
}

const masks = new Map<CountryCode, TextMask>();

/**
 * The national number's mask for a country, formatted as it is typed by the
 * numbering plan's own rules: `(11) 98765-4321` in Brazil, `(201) 555-0123` in
 * the United States. Slots past the plan's grouping stay open for digits, so a
 * longer number is never refused while the plan decides how to group it.
 */
export function phoneMask(country: CountryCode): TextMask {
  const known = masks.get(country);
  if (known !== undefined) return known;

  const mask = defineTextMask({
    id: `phone-${country}`,
    inputMode: 'tel',
    autocomplete: 'tel-national',
    pattern: (value) => {
      const digits = value.replace(/\D/g, '').slice(0, MAX_NATIONAL_DIGITS);
      const formatted = digits === '' ? '' : new AsYouType(country).input(digits);
      const slots = [...formatted].map((character) => (/\d/.test(character) ? D : character));
      const open = MAX_NATIONAL_DIGITS - digits.length;

      return [...slots, ...Array<RegExp>(open).fill(D)];
    },
  });
  masks.set(country, mask);

  return mask;
}
