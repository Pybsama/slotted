import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertContractShape } from '../../contract.schema.mjs';

const contract = JSON.parse(await readFile(new URL('./contract.json', import.meta.url), 'utf8'));
const { phoneField } = contract.members;

test('satisfies the shared contract schema', () => {
  assertContractShape(contract);
});

test('names the identifier a consumer selects the family by', () => {
  assert.equal(contract.family, 'phone-field');
  assert.equal(contract.ui, 'phone-field');
});

/**
 * Taiga's international phone input, Mantine's PhoneInput and
 * react-phone-number-input all put the country before the number inside one
 * border. The frame is `text-field`'s and the country list is `select`'s, so
 * a phone field reads, sizes and searches like the two families it is made of.
 */
test('is a text field whose start is a country picker', () => {
  assert.deepEqual(phoneField.parts, [
    'root',
    'country',
    'flag',
    'dial',
    'option-name',
    'option-dial',
  ]);
  assert.deepEqual(contract.composes, { frame: 'text-field', countries: 'select' });
});

test('holds the number in E.164 and the country, each owned by the field or by the consumer', () => {
  assert.equal(contract.stateModel.value.controlled, 'value');
  assert.deepEqual(contract.stateModel.value.reasons, ['keyboard', 'clear', 'programmatic']);
  assert.equal(contract.stateModel.selection.controlled, 'country');
  assert.deepEqual(contract.stateModel.selection.reasons, ['pointer', 'keyboard', 'programmatic']);
  assert.equal(contract.phone.value, 'E.164');
});

/**
 * libphonenumber-js is an optional peer, like `echarts` for the chart: only a
 * product with a phone field downloads the numbering plans. The flags are
 * the consumer's import of country-flag-icons, passed in, so a product that
 * does not want them pays nothing.
 */
test('reads the numbering plans from an optional peer and takes its flags from the consumer', () => {
  assert.deepEqual(contract.phone.peers, ['libphonenumber-js', 'country-flag-icons']);
  assert.equal(contract.phone.module, '@slotted/core/phone');
  assert.equal(contract.phone.mask, 'phoneMask(country), on @slotted/core/mask');
  assert.deepEqual(contract.phone.validity, [
    'empty',
    'incomplete',
    'possible',
    'valid',
    'invalid',
  ]);
});

test('detects the country of a pasted international number and announces it', () => {
  assert.match(contract.phone.paste, /\+ or 00/);
  assert.ok(contract.messages.includes('countryDetected'));
});

test('names the country picker by the country it holds', () => {
  assert.deepEqual(contract.messages, [
    'country',
    'countryDetected',
    'empty',
    'preferred',
    'allCountries',
    'search',
  ]);
});

test('declares one scenario per demonstration the reference page owes', () => {
  assert.deepEqual(contract.scenarios.phoneField, [
    'playground',
    'brazil',
    'united-states',
    'paste',
    'validity',
    'preferred',
    'flags',
    'sizes',
    'states',
    'rtl',
  ]);
});
