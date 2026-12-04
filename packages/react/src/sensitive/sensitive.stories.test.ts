import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/sensitive/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { REACT_SENSITIVE_DOCS } from './sensitive.docs';
import * as sensitiveStories from './sensitive.stories';

describe('Sensitive stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios.sensitive, sensitiveStories)).toEqual([]);
  });

  it('documents each public component API', () => {
    for (const member of Object.keys(contract.members) as Array<
      keyof typeof REACT_SENSITIVE_DOCS
    >) {
      expect(apiMetadataErrors(contract.members[member], REACT_SENSITIVE_DOCS[member].api)).toEqual(
        [],
      );
    }
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs: REACT_SENSITIVE_DOCS.sensitive,
        framework: 'React',
        member: contract.members.sensitive,
        scenarioIds: contract.scenarios.sensitive,
      }),
    ).toEqual([]);
  });

  it('keeps curated snippets formatted', async () => {
    const snippets = Object.values(REACT_SENSITIVE_DOCS).flatMap((docs) => [
      ...docs.snippets,
      ...docs.scenes.map((scene) => scene.snippet),
    ]);
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
