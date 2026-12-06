import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertContractShape } from '../../contract.schema.mjs';

const contract = JSON.parse(await readFile(new URL('./contract.json', import.meta.url), 'utf8'));
const { scrollWheel } = contract.members;

test('satisfies the shared contract schema', () => {
  assertContractShape(contract);
});

test('names the identifier a consumer selects the family by', () => {
  assert.equal(contract.family, 'scroll-wheel');
  assert.equal(contract.ui, 'scroll-wheel');
});

/** The root groups the columns and draws the center band; each column is one spinbutton. */
test('is a root with columns of options and separators between them', () => {
  assert.deepEqual(scrollWheel.parts, ['root', 'indicator', 'column', 'option', 'separator']);
});

test('holds one value per column, owned by the column or by the consumer', () => {
  assert.equal(contract.stateModel.value.controlled, 'value');
  assert.deepEqual(contract.stateModel.value.reasons, ['pointer', 'keyboard', 'programmatic']);
});

test('answers the spinbutton keys, the page step and typing', () => {
  const keys = contract.keyboard.map((entry) => entry.key);

  assert.deepEqual(keys, [
    'ArrowUp',
    'ArrowDown',
    'PageUp',
    'PageDown',
    'Home',
    'End',
    'printable characters',
  ]);
  assert.equal(scrollWheel.defaults.pageStep, 5);
});

test('commits when the scroll settles, snaps natively, and loops over five copies', () => {
  assert.match(contract.wheel.commit, /scrollend/);
  assert.match(contract.wheel.snap, /scroll-snap/);
  assert.match(contract.wheel.loop, /five copies/);
  assert.match(contract.wheel.motion, /prefers-reduced-motion/);
});

test('writes no word of its own', () => {
  assert.equal(contract.messages, undefined);
  assert.match(contract.messagesReason, /consumer/);
});

test('declares the scenarios the Lab and both reference pages demonstrate', () => {
  assert.deepEqual(contract.scenarios.scrollWheel, [
    'playground',
    'time-24',
    'time-12',
    'date',
    'disabled-options',
    'perspective',
    'sizes',
    'in-a-sheet',
    'reduced-motion',
    'keyboard',
  ]);
});
