import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { PhoneField } from './phone-field';

const FLAGS = { BR: '<svg viewBox="0 0 3 2"><rect width="3" height="2" fill="green"/></svg>' };

describe('PhoneField', () => {
  it('starts in the country of its E.164 value and shows the national number formatted', () => {
    const { container } = render(
      <PhoneField aria-label="Phone" defaultValue="+5511987654321" flags={FLAGS} locale="en-US" />,
    );

    expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe('(11) 98765-4321');
    expect(screen.getByRole('combobox', { name: 'Country, Brazil +55' })).toBeInTheDocument();
    expect(container.querySelector('[data-ui="phone-field"]')?.getAttribute('data-country')).toBe(
      'BR',
    );
    expect(container.querySelector('[data-part="flag"] svg')).not.toBeNull();
  });

  it('takes the country from the locale, and draws its ISO code without flags', () => {
    const { container } = render(<PhoneField aria-label="Phone" locale="pt-BR" />);

    expect(screen.getByRole('combobox', { name: 'Country, Brasil +55' })).toBeInTheDocument();
    expect(container.querySelector('[data-part="flag"]')?.textContent).toBe('BR');
  });

  it('asks for the number in E.164 as the national digits are typed', () => {
    const onValueChange = vi.fn();
    render(
      <PhoneField
        aria-label="Phone"
        defaultCountry="US"
        locale="en-US"
        onValueChange={onValueChange}
      />,
    );

    type(screen.getByRole('textbox'), '2015550123');

    expect(onValueChange).toHaveBeenLastCalledWith('+12015550123', expect.anything());
    expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe('(201) 555-0123');
  });

  it('moves to the country of a pasted international number, and says so', async () => {
    const onValueChange = vi.fn();
    const onCountryChange = vi.fn();
    render(
      <PhoneField
        aria-label="Phone"
        defaultCountry="BR"
        locale="en-US"
        onCountryChange={onCountryChange}
        onValueChange={onValueChange}
      />,
    );

    fireEvent.paste(screen.getByRole('textbox'), {
      clipboardData: { getData: () => '+44 20 7946 0958' },
    });

    expect(onCountryChange).toHaveBeenLastCalledWith('GB', expect.anything());
    expect(onValueChange).toHaveBeenLastCalledWith('+442079460958', expect.anything());
    expect(screen.getByRole('combobox', { name: /United Kingdom \+44/ })).toBeInTheDocument();
    await vi.waitFor(() => {
      expect(document.body.textContent).toContain('Country set to United Kingdom +44');
    });
  });

  it('keeps the digits under the new code when the country changes', () => {
    const onValueChange = vi.fn();
    render(
      <PhoneField
        aria-label="Phone"
        countries={['BR', 'PT']}
        defaultValue="+5521987654321"
        locale="en-US"
        onValueChange={onValueChange}
      />,
    );

    fireEvent.click(screen.getByRole('combobox', { name: /Brazil/ }));
    fireEvent.click(screen.getByRole('option', { name: /Portugal/ }));

    expect(onValueChange).toHaveBeenLastCalledWith('+35121987654321', expect.anything());
  });
});

/**
 * Types as a browser does: a `beforeinput` the mask may refuse, then the
 * insertion and the `input` event it corrects to the pattern.
 */
function type(input: HTMLElement, text: string) {
  const element = input as HTMLInputElement;
  element.focus();
  for (const data of text) {
    const init = { bubbles: true, cancelable: true, data, inputType: 'insertText' };
    if (!element.dispatchEvent(new InputEvent('beforeinput', init))) continue;

    const at = element.selectionStart ?? element.value.length;
    element.value =
      element.value.slice(0, at) + data + element.value.slice(element.selectionEnd ?? at);
    element.setSelectionRange(at + 1, at + 1);
    element.dispatchEvent(new InputEvent('input', init));
  }
}
