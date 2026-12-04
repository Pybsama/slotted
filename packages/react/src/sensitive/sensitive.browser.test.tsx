import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Sensitive } from './sensitive';

describe('Sensitive in the browser', () => {
  it('keeps its box when revealed, so the words after it do not move', () => {
    render(
      <p style={{ fontSize: 20 }}>
        Balance <Sensitive label="balance">$48,213.07</Sensitive>{' '}
        <span data-testid="after">today</span>
      </p>,
    );

    const mask = screen.getByRole('button', { name: 'Show balance' });
    const root = mask.parentElement!;
    const before = root.getBoundingClientRect();
    const after = screen.getByTestId('after').getBoundingClientRect().left;

    fireEvent.click(mask);

    expect(root.getBoundingClientRect().width).toBe(before.width);
    expect(root.getBoundingClientRect().height).toBe(before.height);
    expect(screen.getByTestId('after').getBoundingClientRect().left).toBe(after);
  });

  it('paints nothing of the hidden value, and draws the mosaic over its box', () => {
    render(<Sensitive label="balance">$48,213.07</Sensitive>);

    const mask = screen.getByRole('button', { name: 'Show balance' });
    const value = mask.parentElement!.querySelector('[data-part="value"]')!;
    const mosaic = getComputedStyle(mask, '::before');

    expect(getComputedStyle(value).visibility).toBe('hidden');
    expect(mosaic.opacity).toBe('1');
    expect(mosaic.backgroundImage).toContain('conic-gradient');
    expect(mask.getBoundingClientRect().width).toBe(value.getBoundingClientRect().width);
  });
});
