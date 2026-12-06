import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/scroll-wheel/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { REACT_SCROLL_WHEEL_DOCS } from './scroll-wheel.docs';
import * as scrollWheelStories from './scroll-wheel.stories';

describe('ScrollWheel stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios.scrollWheel, scrollWheelStories)).toEqual([]);
  });

  it('documents each public component API', () => {
    expect(
      apiMetadataErrors(contract.members.scrollWheel, REACT_SCROLL_WHEEL_DOCS.scrollWheel.api),
    ).toEqual([]);
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs: REACT_SCROLL_WHEEL_DOCS.scrollWheel,
        framework: 'React',
        member: contract.members.scrollWheel,
        scenarioIds: contract.scenarios.scrollWheel,
      }),
    ).toEqual([]);
  });

  it('keeps curated snippets formatted', async () => {
    const docs = REACT_SCROLL_WHEEL_DOCS.scrollWheel;
    const snippets = [...docs.snippets, ...docs.scenes.map((scene) => scene.snippet)];
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
