import { describe, expect, it } from 'vitest';

import { MOSAIC_OFFSETS, mosaicOffset } from './sensitive';

describe('mosaicOffset', () => {
  it('gives the same column for the same seed', () => {
    expect(mosaicOffset('IBAN of Tokyo Traders')).toBe(mosaicOffset('IBAN of Tokyo Traders'));
  });

  it('stays inside the columns of the tile', () => {
    const offsets = ['balance', 'tax ID', 'card number', '', 'saldo'].map(mosaicOffset);

    expect(offsets.every((offset) => offset >= 0 && offset < MOSAIC_OFFSETS)).toBe(true);
  });

  it('spreads the rows of a table over more than one pattern', () => {
    const rows = ['Exotic Liquids', 'Tokyo Traders', 'Pavlova, Ltd.'].map((name) =>
      mosaicOffset(`IBAN of ${name}`),
    );

    expect(new Set(rows).size).toBeGreaterThan(1);
  });
});
