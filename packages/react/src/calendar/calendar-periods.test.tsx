import { plainDate } from '@slotted/core/date';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Calendar } from './calendar';

describe('Calendar periods', () => {
  it('chooses the week a pressed day falls in, starting where the locale starts it', () => {
    const onValueChange = vi.fn();

    render(
      <Calendar
        aria-label="Week"
        defaultFocusedDate={plainDate(2026, 12, 3)}
        granularity="week"
        locale="de-DE"
        onValueChange={onValueChange}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Woche 49|Week 49/ }));
    expect(onValueChange).toHaveBeenLastCalledWith(plainDate(2026, 11, 30), expect.anything());
  });

  it('numbers a Sunday week by the locale and names its days', () => {
    render(
      <Calendar
        aria-label="Week"
        defaultValue={plainDate(2026, 11, 29)}
        granularity="week"
        locale="en-US"
      />,
    );

    expect(screen.getByRole('button', { name: 'Week 49, Nov 29 – Dec 5' })).toBeInTheDocument();
  });

  it('opens on the quarters and chooses one with the keyboard', () => {
    const onValueChange = vi.fn();

    render(
      <Calendar
        aria-label="Quarter"
        defaultFocusedDate={plainDate(2026, 4, 1)}
        granularity="quarter"
        locale="en-US"
        onValueChange={onValueChange}
      />,
    );

    const second = screen.getByRole('button', { name: 'Q2 2026, Apr – Jun' });
    expect(second).toHaveAttribute('tabindex', '0');

    fireEvent.keyDown(second, { key: 'ArrowDown' });
    fireEvent.keyDown(screen.getByRole('button', { name: /^Q4 2026/ }), { key: 'Enter' });

    expect(onValueChange).toHaveBeenLastCalledWith(plainDate(2026, 10, 1), expect.anything());
  });

  it('refuses a quarter the bounds leave no day of', () => {
    render(
      <Calendar
        aria-label="Quarter"
        defaultFocusedDate={plainDate(2026, 4, 1)}
        granularity="quarter"
        locale="en-US"
        min={plainDate(2026, 5, 15)}
      />,
    );

    expect(screen.getByRole('button', { name: /^Q1 2026/ })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    expect(screen.getByRole('button', { name: /^Q2 2026/ })).not.toHaveAttribute('aria-disabled');
  });

  it('chooses a year in the years, and goes no lower', () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <Calendar
        aria-label="Year"
        defaultFocusedDate={plainDate(2026, 1, 1)}
        granularity="year"
        locale="en-US"
        onValueChange={onValueChange}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: '2027' }));

    expect(onValueChange).toHaveBeenLastCalledWith(plainDate(2027, 1, 1), expect.anything());
    expect(container.querySelector('[data-view]')).toHaveAttribute('data-view', 'year');
  });
});

describe('Calendar ranges of periods', () => {
  it('draws a run of quarters across the turn of the year', () => {
    const onValueChange = vi.fn();
    render(
      <Calendar
        aria-label="Quarters"
        defaultFocusedDate={plainDate(2026, 7, 1)}
        granularity="quarter"
        locale="en-US"
        onValueChange={onValueChange}
        selectionMode="range"
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /^Q3 2026/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Next year' }));
    fireEvent.click(screen.getByRole('button', { name: /^Q1 2027/ }));

    expect(onValueChange).toHaveBeenLastCalledWith(
      { start: plainDate(2026, 7, 1), end: plainDate(2027, 3, 31) },
      expect.anything(),
    );
    expect(screen.getByRole('button', { name: /^Q1 2027/ })).toHaveAttribute('data-range-end');
  });

  it('marks the quarters inside a run', () => {
    render(
      <Calendar
        aria-label="Quarters"
        defaultValue={{ start: plainDate(2026, 1, 1), end: plainDate(2026, 12, 31) }}
        granularity="quarter"
        locale="en-US"
        selectionMode="range"
      />,
    );

    expect(screen.getByRole('button', { name: /^Q1 2026/ })).toHaveAttribute('data-range-start');
    expect(screen.getByRole('button', { name: /^Q2 2026/ })).toHaveAttribute('data-in-range');
    expect(screen.getByRole('button', { name: /^Q4 2026/ })).toHaveAttribute('data-range-end');
  });

  it('runs whole weeks from the first press to the second', () => {
    const onValueChange = vi.fn();
    render(
      <Calendar
        aria-label="Weeks"
        defaultFocusedDate={plainDate(2026, 12, 1)}
        granularity="week"
        locale="en-US"
        onValueChange={onValueChange}
        selectionMode="range"
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /^Week 49/ }));
    fireEvent.click(screen.getByRole('button', { name: /^Week 51/ }));

    expect(onValueChange).toHaveBeenLastCalledWith(
      { start: plainDate(2026, 11, 29), end: plainDate(2026, 12, 19) },
      expect.anything(),
    );
  });
});
