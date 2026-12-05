import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { provideSlotted } from '@slotted/angular/i18n';
import { PT_BR } from '@slotted/core/i18n/pt-BR';
import type { TrackerItem } from '@slotted/core/tracker';

import { SlTracker } from './tracker';
import { SlTrackerBar } from './tracker-bar';
import { provideTrackerDefaults } from './tracker-defaults';
import {
  SlTrackerHeader,
  SlTrackerLabel,
  SlTrackerLegend,
  SlTrackerSummary,
} from './tracker-parts';

const DAYS: TrackerItem[] = [
  { key: '2026-12-01', status: 'success', label: 'Dec 1' },
  { key: '2026-12-02', status: 'unknown', label: 'Dec 2' },
  { key: '2026-12-03', status: 'danger', label: 'Dec 3', detail: 'Down 12 min' },
];

@Component({
  standalone: true,
  imports: [
    SlTracker,
    SlTrackerBar,
    SlTrackerHeader,
    SlTrackerLabel,
    SlTrackerLegend,
    SlTrackerSummary,
  ],
  template: `
    <div slTracker [items]="days" [activatable]="activatable" (activate)="activated.push($event)">
      <div slTrackerHeader>
        <span slTrackerLabel>Northwind API</span>
        <span slTrackerSummary>66.7% uptime</span>
      </div>
      <div slTrackerBar></div>
      <div slTrackerLegend start="3 days ago" end="Today"></div>
    </div>
  `,
})
class Host {
  days = DAYS;
  activatable = false;
  readonly activated: (readonly TrackerItem[])[] = [];
}

function renderTracker(options: { activatable?: boolean; providers?: unknown[] } = {}) {
  TestBed.configureTestingModule({ providers: (options.providers ?? []) as never[] });

  const fixture = TestBed.createComponent(Host);

  fixture.componentInstance.activatable = options.activatable ?? false;
  fixture.detectChanges();
  TestBed.tick();

  const element = fixture.nativeElement as HTMLElement;
  const root = element.querySelector<HTMLElement>('[data-ui="tracker"]')!;
  const grid = element.querySelector<HTMLElement>('[role="grid"]')!;
  const cells = () => [...element.querySelectorAll<HTMLElement>('[role="gridcell"]')];
  const nameOf = (node: HTMLElement) =>
    document.getElementById(node.getAttribute('aria-labelledby') ?? '')?.textContent?.trim();

  return { fixture, root, grid, cells, nameOf };
}

describe('SlTracker', () => {
  beforeEach(() => {
    TestBed.resetTestingModule();
  });

  it('draws a grid named by its label and described by its summary', () => {
    const { grid, nameOf, root } = renderTracker();

    expect(nameOf(grid)).toBe('Northwind API');
    expect(document.getElementById(grid.getAttribute('aria-describedby')!)?.textContent).toBe(
      '66.7% uptime',
    );
    expect(root.getAttribute('data-size')).toBe('md');
    expect(root.querySelector('[data-part="legend"]')?.textContent).toBe('3 days agoToday');
  });

  it('names each block by its label and its detail, or its status word', () => {
    const { cells, nameOf } = renderTracker();

    expect(cells().map((cell) => cell.getAttribute('data-status'))).toEqual([
      'success',
      'unknown',
      'danger',
    ]);
    expect(cells().map(nameOf)).toEqual([
      'Dec 1: No issues',
      'Dec 2: No data',
      'Dec 3: Down 12 min',
    ]);
  });

  it('keeps one tab stop, moved by the arrows, Home and End', () => {
    const { cells } = renderTracker();

    expect(cells().map((cell) => cell.tabIndex)).toEqual([0, -1, -1]);

    cells()[0]!.focus();
    cells()[0]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));

    expect(document.activeElement).toBe(cells()[1]);
    expect(cells().map((cell) => cell.tabIndex)).toEqual([-1, 0, -1]);

    cells()[1]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));

    expect(document.activeElement).toBe(cells()[2]);
  });

  it('activates a block by a press, Enter and Space, with the items it stands for', () => {
    const { cells, fixture, grid } = renderTracker({ activatable: true });

    expect(grid.hasAttribute('data-activatable')).toBe(true);

    cells()[2]!.click();
    cells()[0]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));

    expect(fixture.componentInstance.activated).toEqual([[DAYS[2]], [DAYS[0]]]);
  });

  it('is not activatable unless it says so', () => {
    const { cells, fixture, grid } = renderTracker();

    cells()[0]!.click();

    expect(grid.hasAttribute('data-activatable')).toBe(false);
    expect(fixture.componentInstance.activated).toEqual([]);
  });

  it('takes the application defaults, and writes its words in the locale in force', () => {
    const { cells, nameOf, root } = renderTracker({
      providers: [
        provideTrackerDefaults({ size: 'sm' }),
        provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } }),
      ],
    });

    expect(root.getAttribute('data-size')).toBe('sm');
    // language: pt-BR
    expect(nameOf(cells()[1]!)).toBe('Dec 2: Sem dados');
    // language: en-US
  });
});
