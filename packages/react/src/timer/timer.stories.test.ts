import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/timer/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { REACT_TIMER_DOCS } from './timer.docs';
import * as timerStories from './timer.stories';

describe('Timer stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios.timer, timerStories)).toEqual([]);
  });

  it('documents each public component API', () => {
    for (const member of Object.keys(contract.members) as Array<keyof typeof REACT_TIMER_DOCS>) {
      expect(apiMetadataErrors(contract.members[member], REACT_TIMER_DOCS[member].api)).toEqual([]);
    }
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs: REACT_TIMER_DOCS.timer,
        framework: 'React',
        member: contract.members.timer,
        scenarioIds: contract.scenarios.timer,
      }),
    ).toEqual([]);
  });

  it('keeps curated snippets formatted', async () => {
    const snippets = Object.values(REACT_TIMER_DOCS).flatMap((docs) => [
      ...docs.snippets,
      ...docs.scenes.map((scene) => scene.snippet),
    ]);
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
