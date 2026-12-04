import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertContractShape, MUTABLE_CAPABILITIES } from '../../contract.schema.mjs';

const contract = JSON.parse(await readFile(new URL('./contract.json', import.meta.url), 'utf8'));
const amount = contract.members.amount;

test('satisfies the shared contract schema', () => {
  assertContractShape(contract);
});

test('names the identifier a consumer selects the family by', () => {
  assert.equal(contract.family, 'amount');
  assert.equal(contract.ui, 'amount');
});

/**
 * The HTML Standard's `data` element pairs content a reader sees with a
 * machine-readable `value`, which is exactly a formatted sum and the number it
 * stands for. ARIA in HTML maps it to `generic`, whose name is prohibited, so
 * every word a screen reader hears has to be content, never `aria-label`.
 */
test('is a data element, whose value attribute holds the number', () => {
  assert.equal(amount.nativeElement, 'data');
});

/**
 * One part per `Intl.NumberFormat.formatToParts` type a sum of money can
 * produce. `group` belongs to `integer`, because the eye reads the separators
 * as part of the whole units; the parentheses of an accounting negative are
 * the `sign`, because they are how that locale writes the sign. `pad` is the
 * invisible separator and zeros that align a short fraction in a column, and
 * `full` is the whole value a compact figure stands for, for the ear.
 */
test('names a part for every piece of a formatted sum', () => {
  assert.deepEqual(amount.parts, [
    'root',
    'sign',
    'currency',
    'integer',
    'decimal',
    'fraction',
    'compact',
    'pad',
    'full',
  ]);
});

/**
 * The side of the currency belongs to the locale: `R$` before the digits in
 * `pt-BR`, `€` after them in `de-DE`. Taiga's `start`/`end` exists because its
 * pipe does not ask `Intl`; here the axis would only let a consumer write a
 * currency on the wrong side.
 */
test('takes the currency side from the locale, never from an axis', () => {
  assert.ok(!('currencyAlign' in contract.axes));
  assert.deepEqual(contract.axes.currencyDisplay, [
    'symbol',
    'narrowSymbol',
    'code',
    'name',
    'none',
  ]);
});

/**
 * A ledger stores integers of the minor unit so that no sum goes through a
 * float; `minor` takes `1234` as 12.34 in BRL and 1234 in JPY, because the
 * currency decides the minor unit. No surveyed display family has it.
 */
test('reads the value in major or in minor units', () => {
  assert.deepEqual(contract.axes.unit, ['major', 'minor']);
  assert.equal(amount.defaults.unit, 'major');
});

/**
 * A credit is not good in itself: on an expense report a rise is the bad
 * news. The tone is therefore derived from the sign and a valence the
 * consumer states, in the words `stat-card` already uses, and no valence
 * means no tone.
 */
test('derives its tone from the sign and a stated valence', () => {
  assert.deepEqual(contract.axes.goodWhen, ['none', 'up', 'down']);
  assert.equal(amount.defaults.goodWhen, 'none');
  assert.ok(!('tone' in contract.axes));
});

/**
 * A sum in prose takes the type around it; a balance in a header takes a step
 * of the type scale. `inherit` is the default because most amounts sit in a
 * sentence or a cell.
 */
test('inherits its type by default, and takes a step of the scale on request', () => {
  assert.deepEqual(contract.axes.size, ['inherit', 'sm', 'md', 'lg', 'xl']);
  assert.equal(amount.defaults.size, 'inherit');
});

test('draws the whole units at full weight on request', () => {
  assert.deepEqual(contract.axes.emphasis, ['none', 'integer']);
  assert.equal(amount.defaults.emphasis, 'none');
});

/**
 * Every value is the consumer's, and the family registers nothing: there is
 * no state to hold controlled or uncontrolled, and no request to carry a
 * reason.
 */
test('holds no state of its own, and therefore declares no state model', () => {
  for (const capability of MUTABLE_CAPABILITIES) {
    assert.ok(!amount.capabilities.includes(capability), `amount claims ${capability}`);
  }
  assert.ok(!('stateModel' in contract));
  assert.deepEqual(amount.states, ['default']);
});

test('writes no word of its own', () => {
  assert.equal(typeof contract.messagesReason, 'string');
});

test('names one reference page', () => {
  assert.deepEqual(Object.keys(contract.scenarios), ['amount']);
  assert.ok(contract.scenarios.amount.includes('column'));
  assert.ok(contract.scenarios.amount.includes('compact'));
});
