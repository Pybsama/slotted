import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertContractShape } from '../../contract.schema.mjs';

const contract = JSON.parse(await readFile(new URL('./contract.json', import.meta.url), 'utf8'));
const relativeTime = contract.members.relativeTime;

test('satisfies the shared contract schema', () => {
  assertContractShape(contract);
});

test('names the identifier a consumer selects the family by', () => {
  assert.equal(contract.family, 'relative-time');
  assert.equal(contract.ui, 'relative-time');
});

/** `<time datetime>` carries the instant for a machine; the words are for a reader. */
test('is a time element', () => {
  assert.equal(relativeTime.nativeElement, 'time');
});

/**
 * The words a reader sees, and `full`: the weekday, date, time and zone,
 * clipped from view and read after them, because "3 hours ago" alone does not
 * say which afternoon.
 */
test('names the words and the full date as its parts', () => {
  assert.deepEqual(relativeTime.parts, ['root', 'full']);
});

test('takes the lengths and the numeric modes of Intl.RelativeTimeFormat', () => {
  assert.deepEqual(contract.axes.format, ['long', 'short', 'narrow']);
  assert.deepEqual(contract.axes.numeric, ['auto', 'always']);
});

/** A week is the distance past which a date reads better than "8 days ago". */
test('writes the date itself after a week, and updates itself by default', () => {
  assert.deepEqual(relativeTime.defaults, {
    format: 'long',
    numeric: 'auto',
    absoluteAfter: 7,
    live: true,
  });
});

test('holds no state a consumer sets, and therefore declares no state model', () => {
  assert.equal(contract.stateModel, undefined);
  assert.deepEqual(relativeTime.states, ['default']);
});

test('writes no word of its own', () => {
  assert.equal(contract.messages, undefined);
  assert.match(contract.messagesReason, /Intl/);
});

test('declares the scenarios the Lab and both reference pages demonstrate', () => {
  assert.deepEqual(contract.scenarios.relativeTime, [
    'playground',
    'feed',
    'future',
    'formats',
    'threshold',
    'table',
    'locale',
    'live',
    'server',
    'content',
    'composition',
    'accessibility',
  ]);
});
