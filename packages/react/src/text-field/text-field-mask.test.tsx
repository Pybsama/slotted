import { cpfMask } from '@slotted/core/mask';
import { render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { TextField } from './text-field';

describe('TextField mask', () => {
  it('shows a raw controlled value formatted, with the preset keyboard', () => {
    render(<TextField aria-label="CPF" mask={cpfMask} value="52998224725" />);

    const input = screen.getByRole<HTMLInputElement>('textbox');

    expect(input.value).toBe('529.982.247-25');
    expect(input.getAttribute('inputmode')).toBe('numeric');
  });

  it('requests the raw characters as they are typed, and keeps the separators on screen', () => {
    const onValueChange = vi.fn();
    render(<Controlled onValueChange={onValueChange} />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    type(input, '5299');

    expect(onValueChange).toHaveBeenLastCalledWith('5299');
    expect(input.value).toBe('529.9');
  });

  it('requests the value as it reads under maskValue formatted', () => {
    const onValueChange = vi.fn();
    render(
      <TextField
        aria-label="CPF"
        mask={cpfMask}
        maskValue="formatted"
        onValueChange={onValueChange}
      />,
    );
    const input = screen.getByRole<HTMLInputElement>('textbox');

    type(input, '5299');

    expect(onValueChange).toHaveBeenLastCalledWith('529.9', expect.anything());
  });

  it('draws the guide hidden from assistive technology', () => {
    const { container } = render(
      <TextField aria-label="CPF" defaultValue="52998" mask={cpfMask} maskGuide />,
    );

    const guide = container.querySelector('[data-part="guide"]');

    expect(guide?.getAttribute('aria-hidden')).toBe('true');
    expect(guide?.textContent).toBe('529.98_.___-__');
  });
});

function Controlled({ onValueChange }: { onValueChange: (value: string) => void }) {
  const [value, setValue] = useState('');

  return (
    <TextField
      aria-label="CPF"
      mask={cpfMask}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onValueChange(next);
      }}
    />
  );
}

/**
 * Types as a browser does: a `beforeinput` the engine may refuse, then the
 * insertion and the `input` event it corrects to the pattern.
 */
function type(input: HTMLInputElement, text: string) {
  input.focus();
  for (const data of text) {
    const init = { bubbles: true, cancelable: true, data, inputType: 'insertText' };
    if (!input.dispatchEvent(new InputEvent('beforeinput', init))) continue;

    const at = input.selectionStart ?? input.value.length;
    input.value = input.value.slice(0, at) + data + input.value.slice(input.selectionEnd ?? at);
    input.setSelectionRange(at + 1, at + 1);
    input.dispatchEvent(new InputEvent('input', init));
  }
}
