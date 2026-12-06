/**
 * Check digits of the documents and numbers the mask presets format. A mask
 * decides what may be typed; a validator decides whether what was typed is a
 * real number. Each takes the value with or without its separators.
 */

/** A CPF: eleven digits, the last two check digits by modulo 11, not all one digit. */
export function isValidCpf(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;

  const check = (length: number) => {
    let sum = 0;
    for (let at = 0; at < length; at += 1) sum += Number(digits[at]) * (length + 1 - at);
    const rest = (sum * 10) % 11;

    return rest === 10 ? 0 : rest;
  };

  return check(9) === Number(digits[9]) && check(10) === Number(digits[10]);
}

/**
 * A CNPJ, numeric or alphanumeric (Receita Federal, from July 2026): twelve
 * characters of 0-9 or A-Z, then two check digits. Each character counts as its
 * ASCII code minus 48, so a digit keeps its value and A is 17; the weights run
 * 2 to 9 from the right and restart; a remainder below 2 gives 0.
 */
export function isValidCnpj(value: string): boolean {
  const characters = value.toUpperCase().replace(/[^0-9A-Z]/g, '');
  if (!/^[0-9A-Z]{12}\d{2}$/.test(characters) || /^(\d)\1{13}$/.test(characters)) return false;

  const check = (base: string) => {
    let sum = 0;
    for (let at = 0; at < base.length; at += 1) {
      const weight = ((base.length - 1 - at) % 8) + 2;
      sum += (base.charCodeAt(at) - 48) * weight;
    }
    const rest = sum % 11;

    return rest < 2 ? 0 : 11 - rest;
  };

  const first = check(characters.slice(0, 12));
  const second = check(characters.slice(0, 12) + String(first));

  return characters.endsWith(`${first}${second}`);
}

/** A card number by the Luhn checksum, 12 to 19 digits. */
export function isValidLuhn(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  if (digits.length < 12 || digits.length > 19) return false;

  let sum = 0;
  for (let at = 0; at < digits.length; at += 1) {
    let digit = Number(digits[digits.length - 1 - at]);
    if (at % 2 === 1) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }

  return sum % 10 === 0;
}

/** An IBAN by ISO 13616: the first four characters moved to the end, letters as 10 to 35, modulo 97 is 1. */
export function isValidIban(value: string): boolean {
  const characters = value.toUpperCase().replace(/[^0-9A-Z]/g, '');
  if (!/^[A-Z]{2}\d{2}[0-9A-Z]{11,30}$/.test(characters)) return false;

  const moved = characters.slice(4) + characters.slice(0, 4);
  let rest = 0;
  for (const character of moved) {
    const code = /\d/.test(character) ? character : String(character.charCodeAt(0) - 55);
    for (const digit of code) rest = (rest * 10 + Number(digit)) % 97;
  }

  return rest === 1;
}
