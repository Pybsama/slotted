import { describe, expect, it } from 'vitest';

import { isValidCnpj, isValidCpf, isValidIban, isValidLuhn } from './validators';

describe('isValidCpf', () => {
  it('accepts a CPF with or without separators and refuses a wrong check digit', () => {
    expect(isValidCpf('529.982.247-25')).toBe(true);
    expect(isValidCpf('52998224725')).toBe(true);
    expect(isValidCpf('529.982.247-24')).toBe(false);
    expect(isValidCpf('111.111.111-11')).toBe(false);
  });
});

describe('isValidCnpj', () => {
  it('accepts a numeric CNPJ', () => {
    expect(isValidCnpj('11.222.333/0001-81')).toBe(true);
    expect(isValidCnpj('11.222.333/0001-82')).toBe(false);
  });

  /** The worked example of the Receita Federal: 12.ABC.345/01DE-35. */
  it('accepts the alphanumeric CNPJ of the Receita Federal example, in either case', () => {
    expect(isValidCnpj('12.ABC.345/01DE-35')).toBe(true);
    expect(isValidCnpj('12abc34501de35')).toBe(true);
    expect(isValidCnpj('12.ABC.345/01DE-36')).toBe(false);
  });
});

describe('isValidLuhn', () => {
  it('accepts a test card number and refuses one digit changed', () => {
    expect(isValidLuhn('4111 1111 1111 1111')).toBe(true);
    expect(isValidLuhn('4111 1111 1111 1112')).toBe(false);
  });
});

describe('isValidIban', () => {
  it('accepts the ISO 13616 example and refuses one character changed', () => {
    expect(isValidIban('GB82 WEST 1234 5698 7654 32')).toBe(true);
    expect(isValidIban('GB82 WEST 1234 5698 7654 33')).toBe(false);
  });
});
