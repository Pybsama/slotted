import { describe, expect, it } from 'vitest';

import { createTranslator, formMessages } from '../i18n';

import { leaveChangeText } from './leave-change-text';

const t = createTranslator({ locale: 'en-US' }).family(formMessages);

describe('leaveChangeText', () => {
  it('says a text change with both values, and names an empty one', () => {
    expect(
      leaveChangeText(
        { key: 'po', label: 'PO number', kind: 'text', before: '', after: 'PO-118' },
        t,
      ),
    ).toEqual({ before: 'Empty', after: 'PO-118', sentence: 'PO number: Empty to PO-118' });
  });

  it('says a toggle in words and never shows a password', () => {
    expect(
      leaveChangeText(
        { key: 'tax', label: 'Tax exempt', kind: 'toggle', before: 'false', after: 'true' },
        t,
      ).sentence,
    ).toBe('Tax exempt: Off to On');
    expect(
      leaveChangeText({ key: 'pw', label: 'Password', kind: 'secret', before: '', after: '' }, t),
    ).toEqual({ before: null, after: 'Changed', sentence: 'Password: Changed' });
  });
});
