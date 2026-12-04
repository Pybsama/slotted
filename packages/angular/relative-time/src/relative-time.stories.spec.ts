import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';
import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/relative-time/contract.json';
import { ANGULAR_RELATIVE_TIME_DOCS } from './relative-time.docs';
import * as relativeTimeStories from './relative-time.stories';

describe('Angular RelativeTime stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios.relativeTime, relativeTimeStories)).toEqual(
      [],
    );
  });

  it('documents each public component API', () => {
    for (const member of Object.keys(contract.members) as Array<
      keyof typeof ANGULAR_RELATIVE_TIME_DOCS
    >) {
      expect(
        apiMetadataErrors(contract.members[member], ANGULAR_RELATIVE_TIME_DOCS[member].api),
      ).toEqual([]);
    }
  });

  /**
   * What the page owes a reader who has never seen the family: what to import,
   * which element the directive attaches to, what it is made of, and one
   * captioned demonstration per scenario with the code that produced it.
   */
  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs: ANGULAR_RELATIVE_TIME_DOCS.relativeTime,
        framework: 'Angular',
        member: contract.members.relativeTime,
        scenarioIds: contract.scenarios.relativeTime,
      }),
    ).toEqual([]);
  });

  it('keeps curated Angular snippets formatted', async () => {
    const snippets = Object.values(ANGULAR_RELATIVE_TIME_DOCS).flatMap((docs) => [
      ...docs.snippets,
      ...docs.scenes.map((scene) => scene.snippet),
    ]);
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
