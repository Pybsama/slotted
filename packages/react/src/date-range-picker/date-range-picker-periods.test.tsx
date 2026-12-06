import { plainDate, plainYearQuarter, plainYearWeek } from '@slotted/core/date';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { DateRangePicker } from './index';
import { stepPeriodRun } from './period-range';

const SUNDAY = { firstDay: 0, minimalDays: 1 };

const part = (name: string) => document.querySelector(`[data-part="${name}"]`);
const hidden = (name: string) =>
  document.querySelector<HTMLInputElement>(`input[type="hidden"][name="${name}"]`)?.value;

describe('DateRangePicker periods', () => {
  it('runs over quarters, chosen in the quarter grid and counted in quarters', () => {
    const onValueChange = vi.fn();
    render(
      <DateRangePicker
        defaultOpen
        endName="to"
        granularity="quarter"
        locale="en-US"
        onValueChange={onValueChange}
        startName="from"
        today={plainDate(2026, 8, 14)}
      />,
    );

    const calendar = document.querySelector<HTMLElement>('[data-ui="calendar"]')!;
    expect(calendar).toHaveAttribute('data-view', 'quarter');

    fireEvent.click(within(calendar).getByRole('button', { name: /^Q3 2026/ }));
    fireEvent.click(within(calendar).getByRole('button', { name: 'Next year' }));
    fireEvent.click(within(calendar).getByRole('button', { name: /^Q2 2027/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));

    expect(onValueChange).toHaveBeenLastCalledWith(
      { start: plainYearQuarter(2026, 3), end: plainYearQuarter(2027, 2) },
      expect.anything(),
    );
    expect(hidden('from')).toBe('2026-Q3');
    expect(hidden('to')).toBe('2027-Q2');
    expect(screen.getByRole('button', { name: /^Change/ })).toHaveAccessibleName(/4 quarters/);
  });

  it('runs over weeks of the locale and names both ends', () => {
    render(
      <DateRangePicker
        defaultValue={{ start: plainYearWeek(2026, 49), end: plainYearWeek(2026, 51) }}
        granularity="week"
        locale="en-US"
      />,
    );

    expect(screen.getByRole('button', { name: /^Change/ })).toHaveAccessibleName(
      /Week 49, Nov 29 – Dec 5.*Week 51, Dec 13 – 19.*3 weeks/,
    );
    expect(part('separator')).toBeInTheDocument();
  });
});

describe('stepPeriodRun', () => {
  const rules = { count: 'quarters' as const, maxLength: 4 };
  const run = { start: plainDate(2026, 7, 1), end: plainDate(2026, 12, 31) };

  it('lengthens and shortens a run by one period, inside its rules', () => {
    expect(stepPeriodRun(run, 1, 'quarter', SUNDAY, rules)).toEqual({
      start: plainDate(2026, 7, 1),
      end: plainDate(2027, 3, 31),
    });
    expect(stepPeriodRun(run, -1, 'quarter', SUNDAY, rules)).toEqual({
      start: plainDate(2026, 7, 1),
      end: plainDate(2026, 9, 30),
    });
    expect(
      stepPeriodRun(
        { start: run.start, end: plainDate(2026, 9, 30) },
        -1,
        'quarter',
        SUNDAY,
        rules,
      ),
    ).toBeNull();
    expect(
      stepPeriodRun({ start: run.start, end: plainDate(2027, 6, 30) }, 1, 'quarter', SUNDAY, rules),
    ).toBeNull();
  });
});
