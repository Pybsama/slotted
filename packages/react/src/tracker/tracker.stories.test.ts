import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/tracker/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { REACT_TRACKER_DOCS } from './tracker.docs';
import * as trackerStories from './tracker.stories';

describe('Tracker stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios.tracker, trackerStories)).toEqual([]);
  });

  it('documents each public component API', () => {
    for (const member of Object.keys(contract.members) as Array<keyof typeof REACT_TRACKER_DOCS>) {
      expect(apiMetadataErrors(contract.members[member], REACT_TRACKER_DOCS[member].api)).toEqual(
        [],
      );
    }
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs: REACT_TRACKER_DOCS.tracker,
        framework: 'React',
        member: contract.members.tracker,
        scenarioIds: contract.scenarios.tracker,
      }),
    ).toEqual([]);
  });

  it('keeps curated snippets formatted', async () => {
    const snippets = Object.values(REACT_TRACKER_DOCS).flatMap((docs) => [
      ...docs.snippets,
      ...docs.scenes.map((scene) => scene.snippet),
    ]);
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
