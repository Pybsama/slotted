import { describe, expect, it } from 'vitest';

import { createMaskGuide } from './mask-guide';
import { cpfMask } from './presets';

describe('createMaskGuide', () => {
  it('draws the slots left after the typed characters and shows only with focus or a value', () => {
    const input = document.createElement('input');
    const guide = document.createElement('span');
    document.body.append(input, guide);

    const handle = createMaskGuide(input, guide, cpfMask);

    expect(guide.hidden).toBe(true);

    input.value = '529.98';
    input.dispatchEvent(new Event('input'));

    expect(guide.hidden).toBe(false);
    expect(guide.querySelector('[data-typed]')?.textContent).toBe('529.98');
    expect(guide.textContent).toBe('529.98_.___-__');

    handle.destroy();
    input.value = '';
    input.dispatchEvent(new Event('input'));

    expect(guide.textContent).toBe('529.98_.___-__');
  });
});
