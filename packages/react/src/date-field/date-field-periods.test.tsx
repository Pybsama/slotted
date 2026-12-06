import { plainDate } from '@slotted/core/date';
import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { SlottedProvider } from '../i18n';
import { DateField } from './index';

const text = (container: HTMLElement) =>
  container.querySelector('[data-part="segments"]')?.textContent ?? '';
const hidden = (container: HTMLElement) =>
  container.querySelector<HTMLInputElement>('input[type="hidden"]')?.value;

describe('DateField periods', () => {
  it('holds a week: its number and week-numbering year, posted as ISO 8601', () => {
    const { container } = render(
      <DateField
        aria-label="Sprint"
        granularity="week"
        locale="en-US"
        name="sprint"
        value={plainDate(2026, 11, 29)}
      />,
    );

    expect(text(container)).toBe('W49 2026');
    expect(hidden(container)).toBe('2026-W49');
    expect(screen.getByRole('spinbutton', { name: 'week' })).toHaveAttribute('aria-valuemax', '52');
    expect(screen.getByText(/Week 49, Nov 29/)).toBeInTheDocument();
  });

  it('types a quarter and asks for its first day', () => {
    const onValueChange = vi.fn();

    render(
      <DateField
        aria-label="Report"
        defaultValue={plainDate(2026, 1, 1)}
        granularity="quarter"
        locale="en-US"
        onValueChange={onValueChange}
      />,
    );

    fireEvent.keyDown(screen.getByRole('spinbutton', { name: 'quarter' }), { key: '4' });

    expect(onValueChange).toHaveBeenLastCalledWith(plainDate(2026, 10, 1), expect.anything());
  });

  it('writes a quarter in the reader’s language and reads a pasted one', () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <SlottedProvider catalogs={{ 'pt-BR': PT_BR }} locale="pt-BR">
        <DateField
          aria-label="Trimestre"
          granularity="quarter"
          name="q"
          onValueChange={onValueChange}
        />
      </SlottedProvider>,
    );

    fireEvent.paste(screen.getAllByRole('spinbutton')[0]!, {
      clipboardData: { getData: () => 'T3 2026' },
    });

    expect(onValueChange).toHaveBeenLastCalledWith(plainDate(2026, 7, 1), expect.anything());
    expect(text(container)).toBe('T3 2026');
    expect(hidden(container)).toBe('2026-Q3');
  });

  it('holds a year alone', () => {
    const { container } = render(
      <DateField
        aria-label="Fiscal year"
        granularity="year"
        locale="en-US"
        name="fy"
        value={plainDate(2027, 1, 1)}
      />,
    );

    expect(screen.getAllByRole('spinbutton')).toHaveLength(1);
    expect(text(container)).toBe('2027');
    expect(hidden(container)).toBe('2027');
  });
});
