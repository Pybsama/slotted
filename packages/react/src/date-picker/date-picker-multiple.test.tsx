import { plainDate } from '@slotted/core/date';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { DatePicker } from './index';

const TODAY = plainDate(2026, 12, 6);
const SET = [plainDate(2026, 12, 15), plainDate(2026, 12, 16), plainDate(2027, 1, 4)];

describe('DatePicker multiple', () => {
  it('draws the set as chips, the year named only off this year, and posts each date', () => {
    const { container } = render(
      <DatePicker
        defaultValue={SET}
        locale="en-US"
        name="leave"
        selectionMode="multiple"
        today={TODAY}
      />,
    );

    const chips = [...container.querySelectorAll('[data-part="tags"] > :not([data-overflow])')];
    const posted = [...container.querySelectorAll<HTMLInputElement>('input[name="leave"]')];

    expect(chips.map((chip) => chip.textContent)).toEqual(['Dec 15', 'Dec 16', 'Jan 4, 2027']);
    expect(posted.map((input) => input.value)).toEqual(['2026-12-15', '2026-12-16', '2027-01-04']);
  });

  it('takes a date out from its chip', () => {
    const onValueChange = vi.fn();
    render(
      <DatePicker
        defaultValue={SET}
        locale="en-US"
        onValueChange={onValueChange}
        selectionMode="multiple"
        today={TODAY}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Remove Dec 16' }));

    expect(onValueChange).toHaveBeenLastCalledWith([SET[0], SET[2]], expect.anything());
  });

  it('refuses a press past the limit, says so in the head, and applies a removal', () => {
    const onValueChange = vi.fn();
    render(
      <DatePicker
        defaultOpen
        defaultValue={SET.slice(0, 2)}
        locale="en-US"
        maxValues={2}
        onValueChange={onValueChange}
        selectionMode="multiple"
        today={TODAY}
      />,
    );

    fireEvent.click(day(18));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByText('2 of 2 days')).toBeInTheDocument();
    expect(screen.getByText('Limit reached')).toBeInTheDocument();

    fireEvent.click(day(15));
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));

    expect(onValueChange).toHaveBeenLastCalledWith([SET[1]], expect.anything());
  });
});

function day(number: number) {
  const button = screen
    .getAllByRole('button')
    .find((candidate) => candidate.textContent?.trim() === String(number));
  if (button === undefined) throw new Error(`no day ${number}`);

  return button;
}
