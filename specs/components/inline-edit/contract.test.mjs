import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertContractShape } from '../../contract.schema.mjs';

const contract = JSON.parse(await readFile(new URL('./contract.json', import.meta.url), 'utf8'));
const member = contract.members['inline-edit'];

test('satisfies the shared contract schema', () => {
  assertContractShape(contract);
});

test('names the identifier a consumer selects the family by', () => {
  assert.equal(contract.family, 'inline-edit');
  assert.equal(contract.ui, 'inline-edit');
});

/**
 * Atlassian's InlineEdit, Ark's Editable and PrimeNG's Inplace each switch a
 * read view for an edit view. Atlassian takes any control as the edit view;
 * Ark ships its own input. The family takes the consumer's control, so a
 * select, a date or a number edits in place as a text does.
 */
test('takes any value control as its editor', () => {
  assert.deepEqual(contract.composes.editor, [
    'text-field',
    'textarea',
    'number-field',
    'select',
    'date-picker',
  ]);
  assert.match(contract.inlineEdit.editor, /value and onValueChange/);
});

test('draws the read view and the editor in one box, with the actions and the error beside it', () => {
  assert.deepEqual(member.parts, [
    'root',
    'preview',
    'value',
    'indicator',
    'editor',
    'actions',
    'confirm',
    'cancel',
    'error',
  ]);
  assert.match(contract.inlineEdit.box, /same box/);
});

test('holds the saved value and the editing mode, each owned by the family or by the consumer', () => {
  assert.equal(contract.stateModel.value.request, 'onValueChange');
  assert.equal(contract.stateModel.editing.controlled, 'editing');
  assert.equal(contract.stateModel.editing.uncontrolled, 'defaultEditing');
  assert.ok(contract.stateModel.editing.reasons.includes('escape'));
  assert.ok(contract.stateModel.editing.reasons.includes('blur'));
});

test('saves asynchronously, keeps the draft on a refusal and says why', () => {
  assert.ok(member.capabilities.includes('loading'));
  assert.ok(member.states.includes('invalid'));
  assert.match(contract.inlineEdit.save, /signal/);
  assert.match(contract.inlineEdit.error, /draft stays/);
});

test('takes the size steps of the controls, so the preview and the editor share one box', () => {
  assert.deepEqual(contract.axes.size, ['sm', 'md', 'lg']);
  assert.equal(member.defaults.size, 'md');
  assert.equal(member.defaults.multiline, false);
});

test('saves on blur by default, and on Enter, and drops the draft on Escape', () => {
  assert.equal(member.defaults.commitOnBlur, true);
  const keys = contract.keyboard.map((entry) => entry.key);
  assert.deepEqual(keys, ['Enter', 'Space', 'Mod+Enter', 'Escape', 'Tab']);
});
