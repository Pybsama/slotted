import { afterEach, describe, expect, it, vi } from 'vitest';

import { caretRect, copyTextBox } from './caret-rect';

describe('caretRect', () => {
  afterEach(() => {
    document.body.replaceChildren();
    vi.restoreAllMocks();
  });

  it('copies the text box and wraps the copy as a textarea wraps', () => {
    const textarea = document.createElement('textarea');
    textarea.style.fontSize = '13px';
    const layer = document.createElement('div');

    copyTextBox(textarea, layer);

    expect(layer.style.fontSize).toBe('13px');
    expect(layer.style.borderColor).toBe('transparent');
    expect(layer.style.whiteSpace).toBe('pre-wrap');
  });

  it('measures in a hidden border-box copy holding the text before the caret, then removes it', () => {
    const textarea = document.createElement('textarea');
    textarea.value = 'Ask @an and more';
    document.body.append(textarea);
    const append = vi.spyOn(document.body, 'append');

    const rect = caretRect(textarea, 7);

    const mirror = append.mock.calls[0]?.[0] as HTMLElement;
    expect(mirror.style.boxSizing).toBe('border-box');
    expect(mirror.style.visibility).toBe('hidden');
    expect(mirror.firstChild?.textContent).toBe('Ask @an');
    expect(mirror.isConnected).toBe(false);
    expect(rect.width).toBe(0);
  });
});
