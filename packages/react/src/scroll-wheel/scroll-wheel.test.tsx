import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ScrollWheel, ScrollWheelColumn, ScrollWheelSeparator } from './index';

const HOURS = Array.from({ length: 24 }, (_, hour) => {
  const label = String(hour).padStart(2, '0');

  return { label, value: label };
});
const MINUTES = Array.from({ length: 60 }, (_, minute) => {
  const label = String(minute).padStart(2, '0');

  return { label, value: label };
});

describe('ScrollWheel', () => {
  it('draws a group of spinbuttons, each naming its option in words', () => {
    render(
      <ScrollWheel aria-label="Departure">
        <ScrollWheelColumn aria-label="Hour" defaultValue="09" options={HOURS} />
        <ScrollWheelSeparator>:</ScrollWheelSeparator>
        <ScrollWheelColumn aria-label="Minute" defaultValue="41" loop options={MINUTES} />
      </ScrollWheel>,
    );

    const hour = screen.getByRole('spinbutton', { name: 'Hour' });
    const minute = screen.getByRole('spinbutton', { name: 'Minute' });

    expect(screen.getByRole('group', { name: 'Departure' })).toBeInTheDocument();
    expect(hour).toHaveAttribute('aria-valuetext', '09');
    expect(hour).toHaveAttribute('aria-valuenow', '10');
    expect(minute).toHaveAttribute('aria-valuemax', '60');
    expect(minute.querySelectorAll('[data-part="option"]')).toHaveLength(300);
    expect(minute.querySelectorAll('[data-centered]')).toHaveLength(1);
  });

  it('steps with the arrows and the page keys, and wraps a looping column', () => {
    const onValueChange = vi.fn();
    render(
      <ScrollWheel>
        <ScrollWheelColumn
          aria-label="Minute"
          defaultValue="59"
          loop
          onValueChange={onValueChange}
          options={MINUTES}
        />
      </ScrollWheel>,
    );
    const minute = screen.getByRole('spinbutton', { name: 'Minute' });

    fireEvent.keyDown(minute, { key: 'ArrowDown' });
    expect(onValueChange).toHaveBeenLastCalledWith(
      '00',
      expect.objectContaining({ reason: 'keyboard' }),
    );

    fireEvent.keyDown(minute, { key: 'PageDown' });
    expect(minute).toHaveAttribute('aria-valuetext', '05');
  });

  it('skips disabled options with a key and with Home', () => {
    const slots = ['09:00', '09:30', '10:00', '10:30'].map((label, at) => ({
      disabled: at % 2 === 0,
      label,
      value: label,
    }));
    render(
      <ScrollWheel>
        <ScrollWheelColumn aria-label="Slot" options={slots} />
      </ScrollWheel>,
    );
    const slot = screen.getByRole('spinbutton', { name: 'Slot' });

    expect(slot).toHaveAttribute('aria-valuetext', '09:30');
    fireEvent.keyDown(slot, { key: 'ArrowDown' });
    expect(slot).toHaveAttribute('aria-valuetext', '10:30');
    fireEvent.keyDown(slot, { key: 'Home' });
    expect(slot).toHaveAttribute('aria-valuetext', '09:30');
  });

  it('reaches an option by typing its digits in one breath', () => {
    render(
      <ScrollWheel>
        <ScrollWheelColumn aria-label="Minute" options={MINUTES} />
      </ScrollWheel>,
    );
    const minute = screen.getByRole('spinbutton', { name: 'Minute' });

    fireEvent.keyDown(minute, { key: '1', timeStamp: 1000 });
    fireEvent.keyDown(minute, { key: '4', timeStamp: 1200 });

    expect(minute).toHaveAttribute('aria-valuetext', '14');
  });

  it('commits a pressed option, and posts its value with the form', () => {
    const { container } = render(
      <form>
        <ScrollWheel>
          <ScrollWheelColumn aria-label="Hour" name="hour" options={HOURS} />
        </ScrollWheel>
      </form>,
    );

    fireEvent.click(screen.getByText('03'));

    expect(container.querySelector<HTMLInputElement>('input[name="hour"]')?.value).toBe('03');
  });

  it('answers no key while disabled, and leaves the tab order', () => {
    render(
      <ScrollWheel disabled>
        <ScrollWheelColumn aria-label="Hour" options={HOURS} />
      </ScrollWheel>,
    );
    const hour = screen.getByRole('spinbutton', { name: 'Hour' });

    fireEvent.keyDown(hour, { key: 'ArrowDown' });

    expect(hour).toHaveAttribute('aria-valuetext', '00');
    expect(hour).toHaveAttribute('tabindex', '-1');
    expect(hour).toHaveAttribute('aria-disabled', 'true');
  });
});
