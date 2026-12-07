import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';
import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/mentions/contract.json';
import { ANGULAR_MENTIONS_DOCS } from './mentions.docs';
import * as mentionsStories from './mentions.stories';

describe('Angular Mentions stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios.mentions, mentionsStories)).toEqual([]);
  });

  it('documents each public component API', () => {
    expect(
      apiMetadataErrors(contract.members.mentions, ANGULAR_MENTIONS_DOCS.mentions.api),
    ).toEqual([]);
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs: ANGULAR_MENTIONS_DOCS.mentions,
        framework: 'Angular',
        member: contract.members.mentions,
        scenarioIds: contract.scenarios.mentions,
      }),
    ).toEqual([]);
  });

  it('keeps curated Angular snippets formatted', async () => {
    const docs = ANGULAR_MENTIONS_DOCS.mentions;
    const snippets = [...docs.snippets, ...docs.scenes.map((scene) => scene.snippet)];
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
