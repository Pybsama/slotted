import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import { countryOfLocale, phoneCountries, splitInternational, toE164 } from '@slotted/core/phone';
import type { CountryCode } from '@slotted/core/phone';
import { createControllable } from '@slotted/core/state';
import type { ChangeReason, ChangeRequest } from '@slotted/core/state';
import { useState } from 'react';

interface PhoneNumberOptions {
  readonly country: CountryCode | undefined;
  readonly defaultCountry: CountryCode | undefined;
  readonly defaultValue: string | undefined;
  readonly locale: string;
  readonly onCountryChange:
    ((country: CountryCode, request: ChangeRequest<CountryCode>) => void) | undefined;
  readonly onValueChange: ((value: string, request: ChangeRequest<string>) => void) | undefined;
  /** The announcement after a pasted number moved the field to its country. */
  readonly detected: (name: string, dial: string) => string;
  readonly value: string | undefined;
}

/**
 * The number and its country. The number is held in E.164 and the field shows
 * its national digits under the country's mask; a change of country keeps the
 * digits and writes them under the new code, and a paste that starts with +
 * or 00 moves the field to the country the number belongs to.
 */
export function usePhoneNumber(options: PhoneNumberOptions) {
  const { country, defaultCountry, defaultValue, locale, value } = options;
  const [ownValue, setOwnValue] = useState(defaultValue ?? '');
  const [ownCountry, setOwnCountry] = useState<CountryCode>(
    () => defaultCountry ?? countryOfLocale(locale),
  );
  /* The digits as typed: `+551` does not parse yet, and a trunk 0 leaves the E.164 form. */
  const [draft, setDraft] = useState('');

  /* A number carries its own country: an owned value set to +44 … moves the field to GB. */
  const held = value ?? ownValue;
  const split = splitInternational(held, country ?? ownCountry);
  const inForce = country ?? split?.country ?? ownCountry;
  const national =
    draft !== '' && toE164(inForce, draft) === held ? draft : (split?.national ?? '');

  /* The country stays when the number is erased. */
  if (country === undefined && split !== null && split.country !== ownCountry) {
    setOwnCountry(split.country);
  }

  function requestValue(next: string, reason: ChangeReason, source: unknown) {
    const state = createControllable<string>({
      controlled: value,
      initial: held,
      onRequest: (request) => options.onValueChange?.(request.value, request),
    });
    if (state.request(next, reason, source)) setOwnValue(next);
  }

  /** Asks for a country; true unless the consumer cancelled, whoever owns the value. */
  function requestCountry(next: CountryCode, reason: ChangeReason, source: unknown): boolean {
    let cancelled = false;
    const state = createControllable<CountryCode>({
      controlled: country,
      initial: inForce,
      onRequest: (request) => {
        options.onCountryChange?.(request.value, request);
        cancelled = request.cancelled;
      },
    });
    if (state.request(next, reason, source)) setOwnCountry(next);

    return !cancelled;
  }

  function chooseCountry(next: CountryCode, reason: ChangeReason, source: unknown) {
    if (next === inForce || !requestCountry(next, reason, source)) return;
    if (national !== '') requestValue(toE164(next, national), 'programmatic', source);
  }

  function typeNational(digits: string, reason: ChangeReason, source: unknown) {
    setDraft(digits);
    requestValue(toE164(inForce, digits), reason, source);
  }

  /** Reads a pasted international number; returns whether it took the paste. */
  function paste(text: string, source: unknown, document: Document | undefined): boolean {
    const split = splitInternational(text, inForce);
    if (split === null) return false;

    if (split.country !== inForce && requestCountry(split.country, 'keyboard', source)) {
      const named = phoneCountries(locale, [split.country])[0];
      if (named !== undefined)
        getLiveAnnouncer(document).announce(options.detected(named.name, named.dial));
    }
    setDraft(split.national);
    requestValue(toE164(split.country, split.national), 'keyboard', source);

    return true;
  }

  return { chooseCountry, country: inForce, national, paste, typeNational };
}
