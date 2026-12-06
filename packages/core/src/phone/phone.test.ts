import { describe, expect, it } from 'vitest';

import {
  countryOfLocale,
  phoneCountries,
  phoneMask,
  phoneValidity,
  splitInternational,
  splitPreferred,
  toE164,
} from './phone';

describe('phone', () => {
  it('names and sorts the countries in the locale, with their calling codes', () => {
    const countries = phoneCountries('pt-BR', ['BR', 'US', 'DE']);

    expect(countries.map((country) => `${country.name} +${country.dial}`)).toEqual([
      'Alemanha +49',
      'Brasil +55',
      'Estados Unidos +1',
    ]);
  });

  it('puts the preferred countries first, in the order given', () => {
    const { preferred, rest } = splitPreferred(phoneCountries('en-US', ['BR', 'US', 'DE']), [
      'us',
      'BR',
    ]);

    expect(preferred.map((country) => country.code)).toEqual(['US', 'BR']);
    expect(rest.map((country) => country.code)).toEqual(['DE']);
  });

  it('takes the default country from the locale', () => {
    expect(countryOfLocale('pt-BR')).toBe('BR');
    expect(countryOfLocale('en')).toBe('US');
    expect(countryOfLocale('de-AT')).toBe('AT');
  });

  it('formats a national number by its country as it is typed', () => {
    expect(phoneMask('BR').format('11987654321')).toBe('(11) 98765-4321');
    expect(phoneMask('BR').format('1134567890')).toBe('(11) 3456-7890');
    expect(phoneMask('US').format('2015550123')).toBe('(201) 555-0123');
    expect(phoneMask('BR').unmask('(11) 98765-4321')).toBe('11987654321');
  });

  it('writes E.164 and reads a pasted international number back to its country', () => {
    expect(toE164('BR', '(11) 98765-4321')).toBe('+5511987654321');
    expect(toE164('BR', '')).toBe('');
    expect(splitInternational('+55 11 98765-4321')).toEqual({
      country: 'BR',
      national: '11987654321',
    });
    expect(splitInternational('0044 20 7946 0958')).toEqual({
      country: 'GB',
      national: '02079460958',
    });
    expect(splitInternational('11 98765-4321')).toBeNull();
  });

  it('tells a possible number from a valid one', () => {
    expect(phoneValidity('')).toBe('empty');
    expect(phoneValidity('+5511987654321')).toBe('valid');
    expect(phoneValidity('+551198765')).toBe('incomplete');
    expect(phoneValidity('+12005550123')).toBe('possible');
  });
});
