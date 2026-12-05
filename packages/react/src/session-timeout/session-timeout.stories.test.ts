import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/session-timeout/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { REACT_SESSION_TIMEOUT_DOCS } from './session-timeout.docs';
import * as sessionTimeoutStories from './session-timeout.stories';

describe('SessionTimeout stories', () => {
  it('covers every required scenario', () => {
    expect(
      scenarioCoverageErrors(contract.scenarios.sessionTimeout, sessionTimeoutStories),
    ).toEqual([]);
  });

  it('documents each public component API', () => {
    for (const member of Object.keys(contract.members) as Array<
      keyof typeof REACT_SESSION_TIMEOUT_DOCS
    >) {
      expect(
        apiMetadataErrors(contract.members[member], REACT_SESSION_TIMEOUT_DOCS[member].api),
      ).toEqual([]);
    }
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs: REACT_SESSION_TIMEOUT_DOCS.sessionTimeout,
        framework: 'React',
        member: contract.members.sessionTimeout,
        scenarioIds: contract.scenarios.sessionTimeout,
      }),
    ).toEqual([]);
  });

  it('keeps curated snippets formatted', async () => {
    const snippets = Object.values(REACT_SESSION_TIMEOUT_DOCS).flatMap((docs) => [
      ...docs.snippets,
      ...docs.scenes.map((scene) => scene.snippet),
    ]);
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
