import { act, render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Button } from './button';
import { Drawer, DrawerBody, DrawerFooter, DrawerHeader, DrawerPanel, DrawerTitle } from './drawer';
import type { DrawerProps } from './drawer';
import { Menu, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuTrigger } from './menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { TextField } from './text-field';

const OPTIONS = Array.from({ length: 12 }, (_, index) => `Option ${String(index + 1)}`);

const FIELDS: readonly [name: string, control: (label: string) => ReactNode][] = [
  [
    'buttons',
    (label) => (
      <button key={label} style={{ blockSize: 44 }} type="button">
        {label}
      </button>
    ),
  ],
  [
    'links',
    (label) => (
      <a href="#option" key={label} style={{ blockSize: 44 }}>
        {label}
      </a>
    ),
  ],
  ['TextField', (label) => <TextField aria-label={label} key={label} />],
];

const ROWS = Array.from({ length: 24 }, (_, index) => `Row ${String(index + 1)}`);

const LISTS: readonly [name: string, list: ReactNode][] = [
  [
    'Menu',
    <Menu defaultOpen key="menu" presentation="auto">
      <MenuTrigger>Open</MenuTrigger>
      <MenuContent>
        <MenuGroup>
          <MenuGroupLabel>Rows</MenuGroupLabel>
          {ROWS.map((row) => (
            <MenuItem key={row}>{row}</MenuItem>
          ))}
        </MenuGroup>
      </MenuContent>
    </Menu>,
  ],
  [
    'Select',
    <Select defaultOpen key="select" presentation="auto">
      <SelectTrigger>
        <SelectValue placeholder="Row" />
      </SelectTrigger>
      <SelectContent>
        {ROWS.map((row) => (
          <SelectItem key={row} value={row}>
            {row}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>,
  ],
];

/**
 * The header and the footer of a sheet stick over its content, and the browser brings what takes
 * the focus to the edge of the scroll alone, which is behind them. Fields kept a constant clear,
 * less than a tall footer; nothing else kept any.
 */
describe('the focus in a sheet taller than the screen', () => {
  beforeEach(async () => {
    await page.viewport(375, 560);
  });

  afterEach(async () => {
    await page.viewport(412, 915);
  });

  describe.each(FIELDS)('moved over %s', (_, control) => {
    it.each([
      ['a footer of one row', 1, 'full'],
      ['a footer of three rows', 3, 'full'],
      ['the footer of a content sheet', 1, 'content'],
    ] as const)('stands between the header and %s, both ways', async (__, rows, size) => {
      open(OPTIONS.map(control), rows, { size });
      await rested();
      const controls = [...part('body').querySelectorAll<HTMLElement>('button, a, input')];
      act(() => controls[0]!.focus());

      const hidden: string[] = [];
      for (const key of ['{Tab}', '{Shift>}{Tab}{/Shift}']) {
        for (let step = 1; step < controls.length; step += 1) {
          await userEvent.keyboard(key);
          await rested();
          hidden.push(...obscured(document.activeElement as HTMLElement));
        }
      }

      expect(part('footer').offsetHeight).toBeGreaterThanOrEqual(rows === 1 ? 40 : 106);
      expect(document.activeElement).toBe(controls[0]);
      expect(hidden).toEqual([]);
    });
  });

  it('leaves the content where it is when a control of the footer takes the focus', async () => {
    open(OPTIONS.map(FIELDS[0]![1]), 1);
    await rested();
    act(() => part('body').querySelectorAll('button')[5]!.focus());
    await rested();
    const before = layer().scrollTop;

    act(() => part('footer').querySelector('button')!.focus());
    await rested();

    expect(layer().scrollTop).toBe(before);
  });

  it('keeps only a gap clear in a body that scrolls between the two', async () => {
    open(OPTIONS.map(FIELDS[0]![1]), 3, { drag: 'resizer' });
    await rested();
    const body = part('body');
    const controls = [...body.querySelectorAll('button')];
    act(() => controls[0]!.focus());

    const gaps: number[] = [];
    for (let step = 1; step < controls.length; step += 1) {
      await userEvent.keyboard('{Tab}');
      await rested();
      gaps.push(
        body.getBoundingClientRect().bottom -
          document.activeElement!.getBoundingClientRect().bottom,
      );
    }

    expect(Math.min(...gaps)).toBeGreaterThanOrEqual(4);
    expect(Math.min(...gaps)).toBeLessThanOrEqual(10);
  });

  /* The layer scrolls and not the list, and the list families move their active row themselves. */
  it.each(LISTS)('shows every row the arrows reach in a %s', async (_, list) => {
    render(list);
    await rested();

    const hidden: string[] = [];
    for (const key of ['{ArrowDown}', '{ArrowUp}']) {
      for (let step = 1; step < 24; step += 1) {
        await userEvent.keyboard(key);
        await rested();
        hidden.push(...unseen(activeRow()));
      }
    }

    expect(hidden).toEqual([]);
  });

  it('shows the start of a field taller than the room between the two', async () => {
    open(
      [
        ...OPTIONS.map(FIELDS[0]![1]),
        <textarea aria-label="Notes" key="notes" style={{ blockSize: 700 }} />,
      ],
      1,
    );
    await rested();
    const buttons = part('body').querySelectorAll('button');
    act(() => buttons[buttons.length - 1]!.focus());
    await rested();

    await userEvent.keyboard('{Tab}');
    await rested();
    const { top } = document.activeElement!.getBoundingClientRect();

    expect(document.activeElement!.tagName).toBe('TEXTAREA');
    expect(top).toBeGreaterThanOrEqual(part('header').getBoundingClientRect().bottom);
    expect(top).toBeLessThan(part('footer').getBoundingClientRect().top - 44);
  });

  it('shows a control of a list that scrolls on its own', async () => {
    open(
      <div data-testid="list" style={{ blockSize: 200, display: 'grid', overflowY: 'auto' }}>
        {OPTIONS.map(FIELDS[0]![1])}
      </div>,
      1,
    );
    await rested();
    const list = document.querySelector<HTMLElement>('[data-testid="list"]')!;
    const controls = [...list.querySelectorAll('button')];
    act(() => controls[0]!.focus());

    const hidden: string[] = [];
    for (const key of ['{Tab}', '{Shift>}{Tab}{/Shift}']) {
      for (let step = 1; step < controls.length; step += 1) {
        await userEvent.keyboard(key);
        await rested();
        hidden.push(...obscured(document.activeElement as HTMLElement));
        hidden.push(...outside(document.activeElement as HTMLElement, list));
      }
    }

    expect(hidden).toEqual([]);
  });
});

const layer = () => document.querySelector<HTMLElement>('[data-sheet-ready]')!;
const part = (name: string) =>
  layer().querySelector<HTMLElement>(`[data-ui="drawer"] [data-part="${name}"]`)!;

function open(children: ReactNode, rows: number, props: Partial<DrawerProps> = {}) {
  render(
    <Drawer defaultOpen side="bottom" size="full" {...props}>
      <DrawerPanel>
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <div style={{ display: 'grid' }}>{children}</div>
        </DrawerBody>
        <DrawerFooter style={{ display: 'grid' }}>
          {Array.from({ length: rows }, (_, index) => (
            <Button key={index}>Apply</Button>
          ))}
        </DrawerFooter>
      </DrawerPanel>
    </Drawer>,
  );
}

/** What of a control is behind the header or the footer, in words, or nothing. */
function obscured(control: HTMLElement): string[] {
  const box = control.getBoundingClientRect();
  const over = part('header').getBoundingClientRect().bottom - box.top;
  const under = box.bottom - part('footer').getBoundingClientRect().top;
  const name = control.textContent || control.id;

  return [
    ...(over > 0.5 ? [`${name}: ${over.toFixed(1)} behind the header`] : []),
    ...(under > 0.5 ? [`${name}: ${under.toFixed(1)} behind the footer`] : []),
  ];
}

/** The row the keys stand on: the focused one, or the one the focused field points at. */
function activeRow(): HTMLElement {
  const focused = document.activeElement as HTMLElement;
  const id = focused.getAttribute('aria-activedescendant');

  return id === null ? focused : document.getElementById(id)!;
}

/** What of a row is off the screen or behind what sticks to its two edges. */
function unseen(row: HTMLElement): string[] {
  const box = row.getBoundingClientRect();
  const inside = box.top + box.height / 2 > 0 && box.bottom <= 560.5;
  const above = document.elementFromPoint(box.left + box.width / 2, box.top + 1);

  return inside && row.contains(above) ? [] : [`${row.textContent} at ${box.top.toFixed(0)}`];
}

/** What of a control is out of the list that scrolls it. */
function outside(control: HTMLElement, list: HTMLElement): string[] {
  const box = control.getBoundingClientRect();
  const bounds = list.getBoundingClientRect();
  const out = Math.max(bounds.top - box.top, box.bottom - bounds.bottom);

  return out > 0.5 ? [`${control.textContent}: ${out.toFixed(1)} out of the list`] : [];
}

/** The sheet laid out, with no travel in flight, and its scroll still for three frames. */
async function rested() {
  await vi.waitFor(() => {
    expect(document.querySelector('[data-sheet-ready]:not([data-sheet-moving])')).not.toBeNull();
  });
  let still = 0;
  let last = NaN;
  for (let index = 0; index < 120 && still < 3; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const at = layer().scrollTop;
    still = at === last ? still + 1 : 0;
    last = at;
  }
}
