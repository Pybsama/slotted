import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertContractShape } from '../../contract.schema.mjs';

const contract = JSON.parse(await readFile(new URL('./contract.json', import.meta.url), 'utf8'));
const timer = contract.members.timer;

test('satisfies the shared contract schema', () => {
  assertContractShape(contract);
});

test('names the identifier a consumer selects the family by', () => {
  assert.equal(contract.family, 'timer');
  assert.equal(contract.ui, 'timer');
});

/** It sits in a sentence, a badge or a table cell, so it is inline. */
test('is a span', () => {
  assert.equal(timer.nativeElement, 'span');
});

/** `value` is the text that changes; `ring` is the optional progress-circle beside it. */
test('names its text and its ring as its parts', () => {
  assert.deepEqual(timer.parts, ['root', 'value', 'ring']);
});

test('writes digital by default, or in words', () => {
  assert.deepEqual(contract.axes.format, ['digital', 'words']);
  assert.equal(timer.defaults.format, 'digital');
});

/** Thresholds are off until the application states them. */
test('takes its warning and danger thresholds from the application', () => {
  assert.equal(timer.defaults.warnAt, null);
  assert.equal(timer.defaults.dangerAt, null);
  assert.deepEqual(contract.thresholdTones, { warning: 'warning', danger: 'danger' });
});

/**
 * Running is the playback state, as in `carousel`: the application owns it or
 * leaves it to the timer, and a countdown that ends stops itself with the
 * reason `timeout`.
 */
test('models running as playback, stopped by the end of a countdown', () => {
  assert.deepEqual(contract.stateModel.playback, {
    controlled: 'running',
    uncontrolled: 'defaultRunning',
    request: 'onRunningChange',
    reasons: ['timeout', 'programmatic'],
  });
  assert.equal(timer.defaults.defaultRunning, true);
  assert.deepEqual(timer.states, ['default', 'complete']);
});

/** What is left, how late it is, the end, and the sentence a screen reader hears. */
test('writes its words from the catalog', () => {
  assert.deepEqual(contract.messages, ['left', 'overdue', 'ended', 'announcement']);
});

test('declares the scenarios the Lab and both reference pages demonstrate', () => {
  assert.deepEqual(contract.scenarios.timer, [
    'playground',
    'sla',
    'otp',
    'stopwatch',
    'paused',
    'overdue',
    'background',
    'ring',
    'locale',
    'composition',
    'accessibility',
  ]);
});
