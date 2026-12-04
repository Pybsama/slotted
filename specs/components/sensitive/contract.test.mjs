import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertContractShape } from '../../contract.schema.mjs';

const contract = JSON.parse(await readFile(new URL('./contract.json', import.meta.url), 'utf8'));
const sensitive = contract.members.sensitive;

test('satisfies the shared contract schema', () => {
  assertContractShape(contract);
});

test('names the identifier a consumer selects the family by', () => {
  assert.equal(contract.family, 'sensitive');
  assert.equal(contract.ui, 'sensitive');
});

/** It sits in a sentence or a cell, so it is an inline element. */
test('is a span', () => {
  assert.equal(sensitive.nativeElement, 'span');
});

/**
 * `value` keeps its box while hidden, so nothing around it moves; `mask` is
 * the mosaic over it, and the control that reveals it.
 */
test('names the value and the mask over it as its parts', () => {
  assert.deepEqual(sensitive.parts, ['root', 'value', 'mask']);
});

/** `none` leaves revealing to the application: a privacy switch, or its own control. */
test('reveals by a toggle unless held or left to the application, starts hidden, and never hides on its own by default', () => {
  assert.deepEqual(contract.axes.reveal, ['toggle', 'hold', 'none']);
  assert.deepEqual(sensitive.defaults, {
    reveal: 'toggle',
    defaultRevealed: false,
    hideAfter: null,
  });
});

/** A value hidden again by `hideAfter` is a timeout, not the reader's press. */
test('models revealed as state a consumer may own, with timeout as a reason', () => {
  assert.deepEqual(contract.stateModel.revealed, {
    controlled: 'revealed',
    uncontrolled: 'defaultRevealed',
    request: 'onRevealedChange',
    reasons: ['pointer', 'keyboard', 'timeout', 'programmatic'],
  });
  assert.deepEqual(sensitive.states, ['default', 'revealed']);
  assert.deepEqual(contract.stateAttributes, { revealed: 'data-revealed' });
});

test('writes its words from the catalog', () => {
  assert.deepEqual(contract.messages, ['reveal']);
});

test('declares the scenarios the Lab and both reference pages demonstrate', () => {
  assert.deepEqual(contract.scenarios.sensitive, [
    'playground',
    'balance',
    'partial',
    'table',
    'privacy',
    'hold',
    'timeout',
    'locale',
    'composition',
    'accessibility',
  ]);
});
