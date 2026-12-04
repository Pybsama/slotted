import { describe, expect, it } from 'vitest';

import { formatRollingNumber, rollTarget, rollTrend } from './index';
import type { RollingPart } from './index';

/** The parts as `key:text`, so a test reads the columns a binding draws. */
function columns(parts: readonly RollingPart[], digits: readonly string[]) {
  return parts.map((part) =>
    part.type === 'digit' ? `${part.key}:${digits[part.digit]}` : `${part.key}=${part.text}`,
  );
}

describe('formatRollingNumber', () => {
  it('keys each digit by its place, so the ones stay the ones when the number grows', () => {
    const small = formatRollingNumber({ value: 9, locale: 'en-US' })!;
    const large = formatRollingNumber({ value: 10_000, locale: 'en-US' })!;

    expect(columns(small.parts, small.digits)).toEqual(['i0:9']);
    expect(columns(large.parts, large.digits)).toEqual([
      'i4:1',
      'i3:0',
      'g3=,',
      'i2:0',
      'i1:0',
      'i0:0',
    ]);
    expect(large.text).toBe('10,000');
  });

  it('keys the fraction by its place after the separator', () => {
    const display = formatRollingNumber({
      value: 3.25,
      locale: 'en-US',
      format: { minimumFractionDigits: 2 },
    })!;

    expect(columns(display.parts, display.digits)).toEqual(['i0:3', 'decimal0=.', 'f1:2', 'f2:5']);
  });

  it('draws a currency and a percent as symbols that do not roll', () => {
    const price = formatRollingNumber({
      value: 1480,
      locale: 'de-DE',
      format: { style: 'currency', currency: 'EUR' },
    })!;
    const share = formatRollingNumber({
      value: 0.125,
      locale: 'en-US',
      format: { style: 'percent', maximumFractionDigits: 1 },
    })!;

    expect(price.text).toBe('1.480,00 €');
    expect(price.parts.at(-1)).toMatchObject({ type: 'symbol', text: '€' });
    expect(share.text).toBe('12.5%');
  });

  /** U+2212 is as wide as the plus in tabular figures; Intl writes the hyphen-minus. */
  it('draws a negative with the minus sign', () => {
    const display = formatRollingNumber({ value: -42, locale: 'en-US' })!;

    expect(display.parts[0]).toMatchObject({ type: 'symbol', text: '−' });
    expect(display.text).toBe('−42');
  });

  it('rolls the digits of the locale’s numbering system', () => {
    const display = formatRollingNumber({ value: 12, locale: 'ar-EG' })!;

    expect(display.digits.join('')).toBe('٠١٢٣٤٥٦٧٨٩');
    expect(display.parts.filter((part) => part.type === 'digit')).toHaveLength(2);
  });

  /** The columns are laid out left to right; a right-to-left mark among them reverses their order. */
  it('keeps the bidirectional marks in the text and out of the columns', () => {
    const display = formatRollingNumber({
      value: 1480.5,
      locale: 'ar-EG',
      format: { style: 'currency', currency: 'EUR' },
    })!;

    expect(display.text.startsWith('\u200f')).toBe(true);
    expect(
      display.parts.some((part) => part.type === 'symbol' && part.text.includes('\u200f')),
    ).toBe(false);
  });

  it('refuses a value that is not a finite number', () => {
    expect(formatRollingNumber({ value: Number.NaN, locale: 'en-US' })).toBeNull();
  });
});

describe('rollTrend', () => {
  it('follows the sign of the change unless a direction is stated', () => {
    expect(rollTrend(1, 2, 'auto')).toBe('up');
    expect(rollTrend(2, 1, 'auto')).toBe('down');
    expect(rollTrend(2, 1, 'up')).toBe('up');
    expect(rollTrend(2, 2, 'auto')).toBeNull();
  });
});

/** The strip holds 0–9 twice; a target past the first ten is the same glyph. */
describe('rollTarget', () => {
  it('rolls up through 9 to 0 rather than back down', () => {
    expect(rollTarget(3, 7, 'up')).toEqual({ from: 3, to: 7 });
    expect(rollTarget(9, 0, 'up')).toEqual({ from: 9, to: 10 });
  });

  it('rolls down through 0 to 9 rather than back up', () => {
    expect(rollTarget(7, 3, 'down')).toEqual({ from: 7, to: 3 });
    expect(rollTarget(0, 9, 'down')).toEqual({ from: 10, to: 9 });
  });

  it('starts an interrupted roll from where the strip stands', () => {
    expect(rollTarget(14.5, 6, 'up')).toEqual({ from: 4.5, to: 6 });
    expect(rollTarget(14.5, 2, 'up')).toEqual({ from: 4.5, to: 12 });
  });
});
