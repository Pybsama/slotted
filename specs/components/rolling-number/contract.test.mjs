import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertContractShape } from '../../contract.schema.mjs';

const contract = JSON.parse(await readFile(new URL('./contract.json', import.meta.url), 'utf8'));
const rollingNumber = contract.members.rollingNumber;

test('satisfies the shared contract schema', () => {
  assertContractShape(contract);
});

test('names the identifier a consumer selects the family by', () => {
  assert.equal(contract.family, 'rolling-number');
  assert.equal(contract.ui, 'rolling-number');
});

/** `<data value>` carries the number for a machine, as `amount` does. */
test('is a data element', () => {
  assert.equal(rollingNumber.nativeElement, 'data');
});

/**
 * `text` is the final number, clipped from view, read and copied; `number`
 * holds the drawn columns and is hidden from assistive technology. A `digit`
 * column rolls its `strip`; a `symbol` (separator, sign, currency) does not.
 */
test('separates the text that is read from the columns that are drawn', () => {
  assert.deepEqual(rollingNumber.parts, ['root', 'text', 'number', 'digit', 'strip', 'symbol']);
});

test('rolls by the sign of the change unless a direction is stated, and animates by default', () => {
  assert.deepEqual(contract.axes.trend, ['auto', 'up', 'down']);
  assert.deepEqual(rollingNumber.defaults, { trend: 'auto', animated: true });
});

test('holds no state a consumer sets, and therefore declares no state model', () => {
  assert.equal(contract.stateModel, undefined);
  assert.deepEqual(rollingNumber.states, ['default']);
});

test('writes no word of its own', () => {
  assert.equal(contract.messages, undefined);
  assert.match(contract.messagesReason, /Intl/);
});

test('declares the scenarios the Lab and both reference pages demonstrate', () => {
  assert.deepEqual(contract.scenarios.rollingNumber, [
    'playground',
    'kpi',
    'magnitude',
    'negative',
    'currency',
    'decimal',
    'trend',
    'interrupt',
    'reduced',
    'locale',
    'composition',
    'accessibility',
  ]);
});
