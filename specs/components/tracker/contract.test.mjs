import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertContractShape } from '../../contract.schema.mjs';

const contract = JSON.parse(await readFile(new URL('./contract.json', import.meta.url), 'utf8'));
const tracker = contract.members.tracker;

test('satisfies the shared contract schema', () => {
  assertContractShape(contract);
});

test('names the identifier a consumer selects the family by', () => {
  assert.equal(contract.family, 'tracker');
  assert.equal(contract.ui, 'tracker');
});

/** It stands on its own in a card or a status page, so it is a block. */
test('is a div', () => {
  assert.equal(tracker.nativeElement, 'div');
});

/**
 * `bar` is the grid, `row` its one row and `cell` a block; `label` names the
 * grid, `summary` describes it, and `legend` writes where the period starts
 * and ends.
 */
test('names the grid, its row and its blocks, and the words around them, as its parts', () => {
  assert.deepEqual(tracker.parts, [
    'root',
    'header',
    'label',
    'summary',
    'bar',
    'row',
    'cell',
    'legend',
  ]);
});

test('takes three sizes, medium by default', () => {
  assert.deepEqual(contract.axes.size, ['sm', 'md', 'lg']);
  assert.deepEqual(tracker.defaults, { size: 'md' });
});

/**
 * The status vocabulary of `status-indicator`, without `neutral`: a block
 * either has a reading or has none, and `unknown` is the one with none.
 */
test('paints five statuses in the tones of the shared vocabulary', () => {
  assert.deepEqual(contract.axes.status, ['success', 'warning', 'danger', 'info', 'unknown']);
  assert.deepEqual(contract.statusTones, {
    success: 'success',
    warning: 'warning',
    danger: 'danger',
    info: 'accent',
    unknown: 'secondary',
  });
});

/** A word per status, and the names of a block and of a group of blocks. */
test('writes its words from the catalog', () => {
  assert.deepEqual(contract.messages, [
    'success',
    'warning',
    'danger',
    'info',
    'unknown',
    'item',
    'group',
  ]);
});

test('declares the scenarios the Lab and both reference pages demonstrate', () => {
  assert.deepEqual(contract.scenarios.tracker, [
    'playground',
    'uptime',
    'narrow',
    'missing',
    'builds',
    'sizes',
    'activate',
    'locale',
    'composition',
    'accessibility',
  ]);
});
