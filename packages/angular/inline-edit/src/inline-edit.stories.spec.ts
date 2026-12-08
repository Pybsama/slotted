import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';
import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/inline-edit/contract.json';
import { ANGULAR_INLINE_EDIT_DOCS } from './inline-edit.docs';
import * as inlineEditStories from './inline-edit.stories';

describe('Angular InlineEdit stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios['inline-edit'], inlineEditStories)).toEqual(
      [],
    );
  });

  it('documents each public component API', () => {
    expect(
      apiMetadataErrors(
        contract.members['inline-edit'],
        ANGULAR_INLINE_EDIT_DOCS['inline-edit'].api,
        contract.stateModel,
      ),
    ).toEqual([]);
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs: ANGULAR_INLINE_EDIT_DOCS['inline-edit'],
        framework: 'Angular',
        member: contract.members['inline-edit'],
        scenarioIds: contract.scenarios['inline-edit'],
      }),
    ).toEqual([]);
  });

  it('keeps curated Angular snippets formatted', async () => {
    const docs = ANGULAR_INLINE_EDIT_DOCS['inline-edit'];
    const snippets = [...docs.snippets, ...docs.scenes.map((scene) => scene.snippet)];
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
