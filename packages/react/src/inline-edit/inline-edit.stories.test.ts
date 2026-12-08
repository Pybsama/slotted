import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/inline-edit/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { REACT_INLINE_EDIT_DOCS } from './inline-edit.docs';
import * as inlineEditStories from './inline-edit.stories';

describe('InlineEdit stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios['inline-edit'], inlineEditStories)).toEqual(
      [],
    );
  });

  it('documents each public component API', () => {
    expect(
      apiMetadataErrors(contract.members['inline-edit'], REACT_INLINE_EDIT_DOCS['inline-edit'].api),
    ).toEqual([]);
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs: REACT_INLINE_EDIT_DOCS['inline-edit'],
        framework: 'React',
        member: contract.members['inline-edit'],
        scenarioIds: contract.scenarios['inline-edit'],
      }),
    ).toEqual([]);
  });

  it('keeps curated snippets formatted', async () => {
    const docs = REACT_INLINE_EDIT_DOCS['inline-edit'];
    const snippets = [...docs.snippets, ...docs.scenes.map((scene) => scene.snippet)];
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
