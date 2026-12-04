import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/relative-time/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { REACT_RELATIVE_TIME_DOCS } from './relative-time.docs';
import * as relativeTimeStories from './relative-time.stories';

describe('RelativeTime stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios.relativeTime, relativeTimeStories)).toEqual(
      [],
    );
  });

  it('documents each public component API', () => {
    for (const member of Object.keys(contract.members) as Array<
      keyof typeof REACT_RELATIVE_TIME_DOCS
    >) {
      expect(
        apiMetadataErrors(contract.members[member], REACT_RELATIVE_TIME_DOCS[member].api),
      ).toEqual([]);
    }
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs: REACT_RELATIVE_TIME_DOCS.relativeTime,
        framework: 'React',
        member: contract.members.relativeTime,
        scenarioIds: contract.scenarios.relativeTime,
      }),
    ).toEqual([]);
  });

  it('keeps curated snippets formatted', async () => {
    const snippets = Object.values(REACT_RELATIVE_TIME_DOCS).flatMap((docs) => [
      ...docs.snippets,
      ...docs.scenes.map((scene) => scene.snippet),
    ]);
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
