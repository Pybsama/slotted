import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { SlottedProvider } from '../i18n';
import { Sensitive } from './sensitive';
import { SensitiveDefaultsProvider } from './sensitive-defaults';
import { SensitivePrivacyProvider, useSensitivePrivacy } from './sensitive-privacy';

const BALANCE = '$12,480.00';
const mask = () => screen.getByRole('button', { name: 'Show balance' });
const root = () => screen.getByTestId('s');
const value = () => root().querySelector('[data-part="value"]');

function Balance(props: Partial<Parameters<typeof Sensitive>[0]>) {
  return (
    <Sensitive data-testid="s" label="balance" {...props}>
      {BALANCE}
    </Sensitive>
  );
}

describe('Sensitive', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('keeps the value laid out but hidden from assistive technology, under a mask named for it', () => {
    render(<Balance />);

    expect(value()?.textContent).toBe(BALANCE);
    expect(value()?.getAttribute('aria-hidden')).toBe('true');
    expect(root().hasAttribute('data-revealed')).toBe(false);
    expect(mask().getAttribute('aria-pressed')).toBe('false');
    expect(mask().getAttribute('data-part')).toBe('mask');
  });

  it('reveals on a press of the mask, and hides on the next', () => {
    const onRevealedChange = vi.fn();

    render(<Balance onRevealedChange={onRevealedChange} />);
    fireEvent.click(mask(), { detail: 1 });

    expect(root().hasAttribute('data-revealed')).toBe(true);
    expect(value()?.hasAttribute('aria-hidden')).toBe(false);
    expect(mask().getAttribute('aria-pressed')).toBe('true');
    expect(onRevealedChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'pointer' }),
    );

    fireEvent.click(mask(), { detail: 0 });

    expect(root().hasAttribute('data-revealed')).toBe(false);
    expect(onRevealedChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'keyboard' }),
    );
  });

  it('reveals while held and hides on release', () => {
    render(<Balance reveal="hold" />);

    fireEvent.pointerDown(mask(), { pointerId: 1 });
    expect(root().hasAttribute('data-revealed')).toBe(true);

    fireEvent.lostPointerCapture(mask(), { pointerId: 1 });
    expect(root().hasAttribute('data-revealed')).toBe(false);

    fireEvent.keyDown(mask(), { key: ' ' });
    expect(root().hasAttribute('data-revealed')).toBe(true);

    fireEvent.keyUp(mask(), { key: ' ' });
    expect(root().hasAttribute('data-revealed')).toBe(false);
  });

  it('draws only the mosaic under none, with no control of its own', () => {
    render(<Balance reveal="none" />);

    expect(screen.queryByRole('button')).toBeNull();
    expect(root().querySelector('[data-part="mask"]')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('hides again after hideAfter, with the reason timeout', () => {
    vi.useFakeTimers();
    const onRevealedChange = vi.fn();

    render(<Balance defaultRevealed hideAfter={10_000} onRevealedChange={onRevealedChange} />);

    act(() => {
      vi.advanceTimersByTime(10_000);
    });

    expect(root().hasAttribute('data-revealed')).toBe(false);
    expect(onRevealedChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'timeout' }),
    );
  });

  it('obeys a controlled value and only asks', () => {
    const onRevealedChange = vi.fn();

    render(<Balance revealed={false} onRevealedChange={onRevealedChange} />);
    fireEvent.click(mask(), { detail: 1 });

    expect(onRevealedChange).toHaveBeenCalledWith(true, expect.anything());
    expect(root().hasAttribute('data-revealed')).toBe(false);
  });

  it('starts the mosaic at a column taken from the label, and keeps the consumer style', () => {
    render(<Balance style={{ color: 'red' }} />);

    expect(root().style.getPropertyValue('--slotted-sensitive-offset')).toMatch(/^\d$/);
    expect(root().style.color).toBe('red');
  });

  it('follows the privacy mode, and a change of mode resets every value', () => {
    function Switch() {
      const privacy = useSensitivePrivacy();

      return <button onClick={() => privacy.setHidden(!privacy.hidden)}>privacy</button>;
    }

    render(
      <SensitivePrivacyProvider defaultHidden={false}>
        <Switch />
        <Balance />
      </SensitivePrivacyProvider>,
    );

    expect(root().hasAttribute('data-revealed')).toBe(true);

    fireEvent.click(screen.getByText('privacy'));

    expect(root().hasAttribute('data-revealed')).toBe(false);
  });

  it('takes the application defaults, and names the mask in the locale in force', () => {
    render(
      <SlottedProvider locale="pt-BR" catalogs={{ 'pt-BR': PT_BR }}>
        <SensitiveDefaultsProvider reveal="hold">
          <Balance />
        </SensitiveDefaultsProvider>
      </SlottedProvider>,
    );

    expect(root().getAttribute('data-reveal')).toBe('hold');
    // language: pt-BR
    expect(screen.getByRole('button', { name: 'Mostrar balance' })).toBeTruthy();
    // language: en-US
  });
});
