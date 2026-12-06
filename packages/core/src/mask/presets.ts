import { defineTextMask } from './text-mask';

const D = /\d/;
const L = /[A-Za-z]/;
const A = /[0-9A-Za-z]/;

const CPF = [D, D, D, '.', D, D, D, '.', D, D, D, '-', D, D];
/** Twelve characters of 0-9 or A-Z, then two digits: numeric and alphanumeric CNPJ alike. */
const CNPJ = [A, A, '.', A, A, A, '.', A, A, A, '/', A, A, A, A, '-', D, D];

const characters = (value: string) => value.replace(/[^0-9A-Za-z]/g, '');
const digits = (value: string) => value.replace(/\D/g, '');

/** 000.000.000-00 */
export const cpfMask = defineTextMask({ id: 'cpf', inputMode: 'numeric', pattern: () => CPF });

/** 00.000.000/0000-00, letters allowed in the first twelve characters (Receita Federal, July 2026). */
export const cnpjMask = defineTextMask({
  id: 'cnpj',
  inputMode: 'text',
  pattern: () => CNPJ,
  uppercase: true,
});

/** A CPF until a twelfth character or a letter is typed, then a CNPJ. */
export const cpfCnpjMask = defineTextMask({
  id: 'cpf-cnpj',
  inputMode: 'text',
  pattern: (value) => {
    const typed = characters(value);

    return typed.length > 11 || /[A-Za-z]/.test(typed) ? CNPJ : CPF;
  },
  uppercase: true,
});

/** 00000-000 */
export const cepMask = defineTextMask({
  id: 'cep',
  inputMode: 'numeric',
  autocomplete: 'postal-code',
  pattern: () => [D, D, D, D, D, '-', D, D, D],
});

/** ABC-1234 and the Mercosul ABC-1D23: the fifth character is a digit or a letter. */
export const plateMask = defineTextMask({
  id: 'plate',
  inputMode: 'text',
  pattern: () => [L, L, L, '-', D, A, D, D],
  uppercase: true,
});

/** (00) 0000-0000 for a landline, (00) 00000-0000 once an eleventh digit is typed. */
export const phoneBrMask = defineTextMask({
  id: 'phone-br',
  inputMode: 'tel',
  autocomplete: 'tel-national',
  pattern: (value) =>
    digits(value).length > 10
      ? ['(', D, D, ')', ' ', D, D, D, D, D, '-', D, D, D, D]
      : ['(', D, D, ')', ' ', D, D, D, D, '-', D, D, D, D],
});

/** 0000 0000 0000 0000, and 0000 000000 00000 for American Express (34, 37). */
export const cardMask = defineTextMask({
  id: 'card',
  inputMode: 'numeric',
  autocomplete: 'cc-number',
  pattern: (value) => {
    const groups = /^3[47]/.test(digits(value)) ? [4, 6, 5] : [4, 4, 4, 4];

    return groups.flatMap((size, at) => [...(at > 0 ? [' '] : []), ...Array<RegExp>(size).fill(D)]);
  },
});

/** Two letters, two digits, then groups of four letters or digits, up to 34 characters. */
export const ibanMask = defineTextMask({
  id: 'iban',
  inputMode: 'text',
  pattern: () =>
    Array.from({ length: 34 }, (_, at) => {
      const slot = ibanSlot(at);

      return at > 0 && at % 4 === 0 ? [' ', slot] : [slot];
    }).flat(),
  uppercase: true,
});

/** The country code is letters, the check digits are digits, the account is either. */
function ibanSlot(at: number): RegExp {
  if (at < 2) return L;
  if (at < 4) return D;

  return A;
}
