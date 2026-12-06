import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/phone-field/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { REACT_PHONE_FIELD_DOCS } from './phone-field.docs';
import * as phoneFieldStories from './phone-field.stories';

describe('PhoneField stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios.phoneField, phoneFieldStories)).toEqual([]);
  });

  it('documents each public component API', () => {
    expect(
      apiMetadataErrors(contract.members.phoneField, REACT_PHONE_FIELD_DOCS.phoneField.api),
    ).toEqual([]);
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs: REACT_PHONE_FIELD_DOCS.phoneField,
        framework: 'React',
        member: contract.members.phoneField,
        scenarioIds: contract.scenarios.phoneField,
      }),
    ).toEqual([]);
  });

  it('keeps curated snippets formatted', async () => {
    const docs = REACT_PHONE_FIELD_DOCS.phoneField;
    const snippets = [...docs.snippets, ...docs.scenes.map((scene) => scene.snippet)];
    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
