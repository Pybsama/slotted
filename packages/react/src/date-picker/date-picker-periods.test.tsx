import { plainYearQuarter, plainYearWeek } from '@slotted/core/date';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { DatePicker } from './index';

const hidden = (container: HTMLElement) =>
  container.querySelector<HTMLInputElement>('[data-part="hidden-input"]')?.value;
const open = () => fireEvent.click(screen.getByRole('button', { name: /^Change|^Choose/ }));

describe('DatePicker periods', () => {
  it('holds a week, chosen from a day of the grid, and names it on the trigger', () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <DatePicker
        defaultValue={plainYearWeek(2026, 49)}
        granularity="week"
        locale="de-DE"
        name="sprint"
        onValueChange={onValueChange}
      />,
    );

    expect(hidden(container)).toBe('2026-W49');

    open();
    fireEvent.click(screen.getByRole('button', { name: /^Week 48/ }));

    expect(onValueChange).toHaveBeenLastCalledWith(plainYearWeek(2026, 48), expect.anything());
  });

  it('holds a quarter inside its bounds', () => {
    const onValueChange = vi.fn();
    render(
      <DatePicker
        defaultOpen
        defaultValue={plainYearQuarter(2026, 2)}
        granularity="quarter"
        locale="en-US"
        max={plainYearQuarter(2026, 3)}
        onValueChange={onValueChange}
      />,
    );

    expect(document.querySelector('[data-ui="calendar"]')).toHaveAttribute('data-view', 'quarter');
    expect(screen.getByRole('button', { name: /^Q4 2026/ })).toHaveAttribute(
      'aria-disabled',
      'true',
    );

    fireEvent.click(screen.getByRole('button', { name: /^Q3 2026/ }));

    expect(onValueChange).toHaveBeenLastCalledWith(plainYearQuarter(2026, 3), expect.anything());
  });

  it('holds a year as a number', () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <DatePicker
        defaultOpen
        defaultValue={2026}
        granularity="year"
        locale="en-US"
        name="fy"
        onValueChange={onValueChange}
      />,
    );

    expect(hidden(container)).toBe('2026');

    fireEvent.click(screen.getByRole('button', { name: '2027' }));

    expect(onValueChange).toHaveBeenLastCalledWith(2027, expect.anything());
  });
});
