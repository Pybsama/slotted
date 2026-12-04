import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/rolling-number/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { REACT_ROLLING_NUMBER_DOCS } from './rolling-number.docs';
import * as rollingNumberStories from './rolling-number.stories';

describe('RollingNumber stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios.rollingNumber, rollingNumberStories)).toEqual(
      [],
    );
  });

  it('documents each public component API', () => {
    for (const member of Object.keys(contract.members) as Array<
      keyof typeof REACT_ROLLING_NUMBER_DOCS
    >) {
      expect(
        apiMetadataErrors(contract.members[member], REACT_ROLLING_NUMBER_DOCS[member].api),
      ).toEqual([]);
    }
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs: REACT_ROLLING_NUMBER_DOCS.rollingNumber,
        framework: 'React',
        member: contract.members.rollingNumber,
        scenarioIds: contract.scenarios.rollingNumber,
      }),
    ).toEqual([]);
  });

  it('keeps curated snippets formatted', async () => {
    const snippets = Object.values(REACT_ROLLING_NUMBER_DOCS).flatMap((docs) => [
      ...docs.snippets,
      ...docs.scenes.map((scene) => scene.snippet),
    ]);
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
