import { describe, expect, it } from 'vitest';

import {
  cardMask,
  cepMask,
  cnpjMask,
  cpfCnpjMask,
  cpfMask,
  ibanMask,
  phoneBrMask,
  plateMask,
} from './presets';

describe('presets', () => {
  it('formats a CPF pasted with or without its separators, and keeps the digits for a model', () => {
    expect(cpfMask.format('52998224725')).toBe('529.982.247-25');
    expect(cpfMask.format('529.982.247-25')).toBe('529.982.247-25');
    expect(cpfMask.unmask('529.982.247-25')).toBe('52998224725');
    expect(cpfMask.complete('529.982.247-25')).toBe(true);
    expect(cpfMask.complete('529.982')).toBe(false);
  });

  it('formats an alphanumeric CNPJ in upper case', () => {
    expect(cnpjMask.format('12abc34501de35')).toBe('12.ABC.345/01DE-35');
    expect(cnpjMask.unmask('12.ABC.345/01DE-35')).toBe('12ABC34501DE35');
  });

  it('switches from CPF to CNPJ at the twelfth character or at a letter', () => {
    expect(cpfCnpjMask.format('52998224725')).toBe('529.982.247-25');
    expect(cpfCnpjMask.format('11222333000181')).toBe('11.222.333/0001-81');
    expect(cpfCnpjMask.format('12ABC34501DE35')).toBe('12.ABC.345/01DE-35');
  });

  it('formats a CEP, a plate of either kind, a landline and a mobile', () => {
    expect(cepMask.format('01310100')).toBe('01310-100');
    expect(plateMask.format('abc1234')).toBe('ABC-1234');
    expect(plateMask.format('bra2e19')).toBe('BRA-2E19');
    expect(phoneBrMask.format('1134567890')).toBe('(11) 3456-7890');
    expect(phoneBrMask.format('11987654321')).toBe('(11) 98765-4321');
  });

  it('groups a card by its network and an IBAN by fours', () => {
    expect(cardMask.format('4111111111111111')).toBe('4111 1111 1111 1111');
    expect(cardMask.format('378282246310005')).toBe('3782 822463 10005');
    expect(ibanMask.format('gb82west12345698765432')).toBe('GB82 WEST 1234 5698 7654 32');
  });

  it('draws the guide of the pattern in force after what was typed', () => {
    expect(cpfMask.guide('529.98')).toBe('529.98_.___-__');
    expect(cepMask.guide('')).toBe('_____-___');
  });
});
