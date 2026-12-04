import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/amount/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { REACT_AMOUNT_DOCS } from './amount.docs';
import * as amountStories from './amount.stories';

describe('Amount stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios.amount, amountStories)).toEqual([]);
  });

  it('documents each public component API', () => {
    for (const member of Object.keys(contract.members) as Array<keyof typeof REACT_AMOUNT_DOCS>) {
      expect(apiMetadataErrors(contract.members[member], REACT_AMOUNT_DOCS[member].api)).toEqual(
        [],
      );
    }
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs: REACT_AMOUNT_DOCS.amount,
        framework: 'React',
        member: contract.members.amount,
        scenarioIds: contract.scenarios.amount,
      }),
    ).toEqual([]);
  });

  it('keeps curated snippets formatted', async () => {
    const snippets = Object.values(REACT_AMOUNT_DOCS).flatMap((docs) => [
      ...docs.snippets,
      ...docs.scenes.map((scene) => scene.snippet),
    ]);
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
