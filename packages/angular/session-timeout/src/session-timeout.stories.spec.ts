import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';
import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/session-timeout/contract.json';
import { ANGULAR_SESSION_TIMEOUT_DOCS } from './session-timeout.docs';
import * as sessionTimeoutStories from './session-timeout.stories';

describe('Angular SessionTimeout stories', () => {
  it('covers every required scenario', () => {
    expect(
      scenarioCoverageErrors(contract.scenarios.sessionTimeout, sessionTimeoutStories),
    ).toEqual([]);
  });

  it('documents each public component API', () => {
    for (const member of Object.keys(contract.members) as Array<
      keyof typeof ANGULAR_SESSION_TIMEOUT_DOCS
    >) {
      expect(
        apiMetadataErrors(contract.members[member], ANGULAR_SESSION_TIMEOUT_DOCS[member].api),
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
        docs: ANGULAR_SESSION_TIMEOUT_DOCS.sessionTimeout,
        framework: 'Angular',
        member: contract.members.sessionTimeout,
        scenarioIds: contract.scenarios.sessionTimeout,
      }),
    ).toEqual([]);
  });

  it('keeps curated Angular snippets formatted', async () => {
    const snippets = Object.values(ANGULAR_SESSION_TIMEOUT_DOCS).flatMap((docs) => [
      ...docs.snippets,
      ...docs.scenes.map((scene) => scene.snippet),
    ]);
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
