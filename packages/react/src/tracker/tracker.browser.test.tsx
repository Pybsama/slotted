import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Tracker } from './tracker';
import { TrackerBar } from './tracker-bar';
import type { TrackerItem } from './tracker.types';

const NINETY: TrackerItem[] = Array.from({ length: 90 }, (_, day) => ({
  key: `d${day}`,
  status: day === 40 ? 'danger' : 'success',
  label: `Day ${day + 1}`,
}));

const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));

describe('Tracker in the browser', () => {
  it('draws one block per day when the row has room for them', async () => {
    render(
      <div style={{ inlineSize: 720 }}>
        <Tracker items={NINETY}>
          <TrackerBar />
        </Tracker>
      </div>,
    );
    await frame();

    expect(screen.getAllByRole('gridcell')).toHaveLength(90);
    expect(screen.getByRole('grid').hasAttribute('data-grouped')).toBe(false);
  });

  it('groups 90 days into blocks a 240 pixel row has room for, keeping the worst day', async () => {
    render(
      <div style={{ inlineSize: 240 }}>
        <Tracker items={NINETY}>
          <TrackerBar />
        </Tracker>
      </div>,
    );
    await frame();

    const cells = screen.getAllByRole('gridcell');

    expect(cells.length).toBeLessThanOrEqual(40);
    expect(cells.filter((cell) => cell.dataset['status'] === 'danger')).toHaveLength(1);
    expect(screen.getByRole('grid').hasAttribute('data-grouped')).toBe(true);
    expect(cells.at(-1)!.getAttribute('aria-labelledby')).toBeTruthy();
    expect(screen.getByRole('gridcell', { name: /^Day \d+ – Day 90: No issues$/ })).toBeTruthy();
  });

  it('keeps every block on one line, inside the row', async () => {
    render(
      <div style={{ inlineSize: 240 }}>
        <Tracker items={NINETY}>
          <TrackerBar />
        </Tracker>
      </div>,
    );
    await frame();

    const row = screen.getByRole('row').getBoundingClientRect();
    const tops = new Set(
      screen.getAllByRole('gridcell').map((cell) => cell.getBoundingClientRect().top),
    );

    expect(tops.size).toBe(1);
    expect(
      screen.getAllByRole('gridcell').at(-1)!.getBoundingClientRect().right,
    ).toBeLessThanOrEqual(row.right + 0.5);
  });
});
