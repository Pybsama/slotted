import { describe, expect, it } from 'vitest';

import { amountTone, formatAmount } from './index';
import type { AmountDisplayPart } from './index';

/** The parts as `type:text`, so a test reads the split a binding draws. */
function split(parts: readonly AmountDisplayPart[]) {
  return parts.map((part) => `${part.type}:${part.text}`);
}

describe('formatAmount', () => {
  it('splits a sum into the parts a binding draws, separators inside the integer', () => {
    const display = formatAmount({ value: 1234567.5, currency: 'USD', locale: 'en-US' });

    expect(split(display.parts)).toEqual([
      'currency:$',
      'integer:1,234,567',
      'decimal:.',
      'fraction:50',
    ]);
    expect(display.text).toBe('$1,234,567.50');
    expect(display.value).toBe(1234567.5);
    expect(display.sign).toBe('positive');
    expect(display.full).toBeNull();
  });

  it('writes the currency on the side the locale puts it', () => {
    const brazil = formatAmount({ value: 1480, currency: 'BRL', locale: 'pt-BR' });
    const germany = formatAmount({ value: 1480, currency: 'EUR', locale: 'de-DE' });

    expect(brazil.text).toBe('R$\u00a01.480,00');
    expect(split(germany.parts).at(-1)).toBe('currency:€');
  });

  it('takes the minor units from the currency', () => {
    expect(formatAmount({ value: 1480, currency: 'JPY', locale: 'en-US' }).text).toBe('¥1,480');
    expect(formatAmount({ value: 1.5, currency: 'BHD', locale: 'en-US' }).text).toBe(
      'BHD\u00a01.500',
    );
  });

  /** A ledger stores integers of the minor unit; the currency says how many there are. */
  it('reads a value in minor units by the currency', () => {
    expect(
      formatAmount({ value: 1234, unit: 'minor', currency: 'BRL', locale: 'pt-BR' }),
    ).toMatchObject({ value: 12.34, text: 'R$\u00a012,34' });
    expect(
      formatAmount({ value: 1234, unit: 'minor', currency: 'JPY', locale: 'en-US' }).value,
    ).toBe(1234);
  });

  /** U+2212 is as wide as the plus in tabular figures; Intl writes the hyphen-minus. */
  it('draws a fall with the minus sign, as its own part', () => {
    const display = formatAmount({ value: -42.1, currency: 'USD', locale: 'en-US' });

    expect(split(display.parts)[0]).toBe('sign:−');
    expect(display.sign).toBe('negative');
  });

  it('shows the sign as the request asks', () => {
    const rise = formatAmount({
      value: 12,
      currency: 'USD',
      locale: 'en-US',
      signDisplay: 'always',
    });
    const none = formatAmount({
      value: 0,
      currency: 'USD',
      locale: 'en-US',
      signDisplay: 'exceptZero',
    });

    expect(rise.text).toBe('+$12.00');
    expect(none.text).toBe('$0.00');
    expect(none.sign).toBe('zero');
  });

  /** A value that rounds to nought is nought: `-0.001` is not drawn as a debit. */
  it('reads the sign from the value it draws, not from the value it was given', () => {
    const display = formatAmount({ value: -0.001, currency: 'USD', locale: 'en-US' });

    expect(display.sign).toBe('zero');
  });

  it('makes the parentheses of an accounting negative its sign', () => {
    const display = formatAmount({
      value: -1234.56,
      currency: 'USD',
      locale: 'en-US',
      currencySign: 'accounting',
    });

    expect(split(display.parts)).toEqual([
      'sign:(',
      'currency:$',
      'integer:1,234',
      'decimal:.',
      'fraction:56',
      'sign:)',
    ]);
    expect(display.sign).toBe('negative');
  });

  /** A compact figure is a rounding; the ear and the tooltip get the whole value. */
  it('keeps the whole value beside a compact figure', () => {
    const display = formatAmount({
      value: 1234567.89,
      currency: 'BRL',
      locale: 'pt-BR',
      notation: 'compact',
    });

    expect(split(display.parts)).toContain('compact:mi');
    expect(display.full).toBe('R$\u00a01.234.567,89');
  });

  it('writes the amount bare when the currency lives elsewhere', () => {
    const display = formatAmount({
      value: 1480,
      currency: 'BRL',
      locale: 'pt-BR',
      currencyDisplay: 'none',
    });

    expect(display.text).toBe('1.480,00');
  });

  /**
   * A column of yen and dollars aligns on the separator only if the yen
   * reserves the separator and two zeros it does not draw.
   */
  it('pads a short fraction to the column it aligns with', () => {
    const yen = formatAmount({ value: 1480, currency: 'JPY', locale: 'en-US', alignFraction: 2 });
    const dollar = formatAmount({
      value: 14.8,
      currency: 'USD',
      locale: 'en-US',
      alignFraction: 2,
    });
    const dinar = formatAmount({ value: 1, currency: 'BHD', locale: 'en-US', alignFraction: 2 });

    expect(split(yen.parts)).toEqual(['currency:¥', 'integer:1,480', 'pad:.00']);
    expect(yen.text).toBe('¥1,480');
    expect(split(dollar.parts)).not.toContainEqual(expect.stringMatching(/^pad/));
    expect(split(dinar.parts)).not.toContainEqual(expect.stringMatching(/^pad/));
  });

  it('pads before a currency the locale writes after the digits', () => {
    const display = formatAmount({
      value: 1480,
      currency: 'JPY',
      locale: 'de-DE',
      alignFraction: 2,
    });

    expect(split(display.parts)).toEqual([
      'integer:1.480',
      'pad:,00',
      'literal:\u00a0',
      'currency:¥',
    ]);
  });

  it('writes the digits of the locale’s numbering system', () => {
    expect(formatAmount({ value: 12, currency: 'EGP', locale: 'ar-EG' }).text).toMatch(/١٢/);
  });
});

describe('amountTone', () => {
  it('derives the tone from the sign and the stated valence', () => {
    expect(amountTone('positive', 'up')).toBe('success');
    expect(amountTone('negative', 'up')).toBe('danger');
    expect(amountTone('positive', 'down')).toBe('danger');
    expect(amountTone('negative', 'down')).toBe('success');
    expect(amountTone('zero', 'up')).toBe('neutral');
    expect(amountTone('negative', 'none')).toBe('neutral');
  });
});
