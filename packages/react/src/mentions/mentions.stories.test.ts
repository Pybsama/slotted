import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/mentions/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { REACT_MENTIONS_DOCS } from './mentions.docs';
import * as mentionsStories from './mentions.stories';

describe('Mentions stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios.mentions, mentionsStories)).toEqual([]);
  });

  it('documents each public component API', () => {
    expect(apiMetadataErrors(contract.members.mentions, REACT_MENTIONS_DOCS.mentions.api)).toEqual(
      [],
    );
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs: REACT_MENTIONS_DOCS.mentions,
        framework: 'React',
        member: contract.members.mentions,
        scenarioIds: contract.scenarios.mentions,
      }),
    ).toEqual([]);
  });

  it('keeps curated snippets formatted', async () => {
    const docs = REACT_MENTIONS_DOCS.mentions;
    const snippets = [...docs.snippets, ...docs.scenes.map((scene) => scene.snippet)];
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
