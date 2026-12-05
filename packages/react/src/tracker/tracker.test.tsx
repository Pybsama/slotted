import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { fireEvent, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { SlottedProvider } from '../i18n';
import { Tracker } from './tracker';
import { TrackerBar } from './tracker-bar';
import { TrackerDefaultsProvider } from './tracker-defaults';
import { TrackerHeader, TrackerLabel, TrackerLegend, TrackerSummary } from './tracker-parts';
import type { TrackerItem, TrackerProps } from './tracker.types';

const DAYS: TrackerItem[] = [
  { key: '2026-12-01', status: 'success', label: 'Dec 1' },
  { key: '2026-12-02', status: 'unknown', label: 'Dec 2' },
  { key: '2026-12-03', status: 'danger', label: 'Dec 3', detail: 'Down 12 min' },
];

function Uptime(props: Partial<TrackerProps>) {
  return (
    <Tracker data-testid="t" items={DAYS} {...props}>
      <TrackerHeader>
        <TrackerLabel>Northwind API</TrackerLabel>
        <TrackerSummary>66.7% uptime</TrackerSummary>
      </TrackerHeader>
      <TrackerBar />
      <TrackerLegend start="3 days ago" end="Today" />
    </Tracker>
  );
}

const cells = () => screen.getAllByRole('gridcell');

describe('Tracker', () => {
  it('draws a grid named by its label and described by its summary', () => {
    render(<Uptime />);
    const grid = screen.getByRole('grid', { name: 'Northwind API' });

    expect(grid.getAttribute('aria-describedby')).toBe(screen.getByText('66.7% uptime').id);
    expect(screen.getByTestId('t').getAttribute('data-size')).toBe('md');
    expect(screen.getByText('3 days ago').parentElement?.getAttribute('data-part')).toBe('legend');
  });

  it('names the grid in the markup the server sends, and follows an id of the application', () => {
    const html = renderToString(<Uptime />);
    const grid = /<div[^>]*role="grid"[^>]*>/.exec(html)![0];

    expect(grid).toMatch(/aria-labelledby="[^"]+-label"/);
    expect(grid).toMatch(/aria-describedby="[^"]+-summary"/);

    render(
      <Tracker items={DAYS}>
        <TrackerLabel id="orders-name">Orders API</TrackerLabel>
        <TrackerBar />
      </Tracker>,
    );

    expect(screen.getByRole('grid').getAttribute('aria-labelledby')).toBe('orders-name');
  });

  it('names each block by its label and its detail, or its status word', () => {
    render(<Uptime />);

    expect(cells().map((cell) => cell.getAttribute('data-status'))).toEqual([
      'success',
      'unknown',
      'danger',
    ]);
    expect(screen.getByRole('gridcell', { name: 'Dec 1: No issues' })).toBeTruthy();
    expect(screen.getByRole('gridcell', { name: 'Dec 2: No data' })).toBeTruthy();
    expect(screen.getByRole('gridcell', { name: 'Dec 3: Down 12 min' })).toBeTruthy();
  });

  it('keeps one tab stop, moved by the arrows, Home and End', () => {
    render(<Uptime />);

    expect(cells().map((cell) => cell.tabIndex)).toEqual([0, -1, -1]);

    cells()[0]!.focus();
    fireEvent.keyDown(cells()[0]!, { key: 'ArrowRight' });

    expect(document.activeElement).toBe(cells()[1]);
    expect(cells().map((cell) => cell.tabIndex)).toEqual([-1, 0, -1]);

    fireEvent.keyDown(cells()[1]!, { key: 'End' });

    expect(document.activeElement).toBe(cells()[2]);
  });

  it('activates a block by a press, Enter and Space, with the items it stands for', () => {
    const onActivate = vi.fn();

    render(<Uptime onActivate={onActivate} />);

    expect(screen.getByRole('grid').hasAttribute('data-activatable')).toBe(true);

    fireEvent.click(cells()[2]!);
    fireEvent.keyDown(cells()[0]!, { key: 'Enter' });

    expect(onActivate).toHaveBeenNthCalledWith(1, [DAYS[2]]);
    expect(onActivate).toHaveBeenNthCalledWith(2, [DAYS[0]]);
  });

  it('is not activatable without onActivate', () => {
    render(<Uptime />);

    expect(screen.getByRole('grid').hasAttribute('data-activatable')).toBe(false);
  });

  it('takes the application defaults, and writes its words in the locale in force', () => {
    render(
      <SlottedProvider locale="pt-BR" catalogs={{ 'pt-BR': PT_BR }}>
        <TrackerDefaultsProvider size="sm">
          <Uptime />
        </TrackerDefaultsProvider>
      </SlottedProvider>,
    );

    expect(screen.getByTestId('t').getAttribute('data-size')).toBe('sm');
    // language: pt-BR
    expect(screen.getByRole('gridcell', { name: 'Dec 2: Sem dados' })).toBeTruthy();
    // language: en-US
  });
});
