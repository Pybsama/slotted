import { render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { page } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Dialog, DialogContent } from './dialog';
import { Drawer, DrawerPanel } from './drawer';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from './menu';
import { Popover, PopoverContent, PopoverLayer, PopoverTrigger } from './popover';

const TYPED = Object.getOwnPropertyDescriptor(Element.prototype, 'computedStyleMap')!;

/** Panels with no body part: what the consumer writes stands in them directly. */
const PANELS: readonly [family: string, sheet: (children: ReactNode) => ReactNode][] = [
  [
    'Drawer',
    (children) => (
      <Drawer defaultOpen side="bottom" size="content" snapPoints={[0.7]}>
        <DrawerPanel aria-label="Sheet">{children}</DrawerPanel>
      </Drawer>
    ),
  ],
  [
    'Dialog',
    (children) => (
      <Dialog defaultOpen presentation="auto">
        <DialogContent aria-label="Sheet">{children}</DialogContent>
      </Dialog>
    ),
  ],
  [
    'Popover',
    (children) => (
      <Popover defaultOpen presentation="auto">
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverLayer>
          <PopoverContent aria-label="Sheet">{children}</PopoverContent>
        </PopoverLayer>
      </Popover>
    ),
  ],
];

/**
 * A content sheet is as tall as what it holds. The heights of the parts were summed without their
 * positive margins, so a menu with separators ended below the screen. An `auto` margin reads as
 * the free space it fills, and is no part of the content.
 *
 * Firefox before 161 has no `computedStyleMap`, the call that tells one from the other, so every
 * case runs without it too.
 */
describe.each([
  ['with computedStyleMap', true],
  ['without computedStyleMap', false],
])('the height of a content sheet, %s', (_, typed) => {
  beforeEach(async () => {
    await page.viewport(390, 844);
    if (!typed) Object.defineProperty(Element.prototype, 'computedStyleMap', { value: undefined });
  });

  afterEach(async () => {
    Object.defineProperty(Element.prototype, 'computedStyleMap', TYPED);
    await page.viewport(412, 915);
  });

  it.each([0, 1, 2, 3])('ends a menu of %i separators at its bottom padding', async (count) => {
    render(
      <Menu defaultOpen presentation="auto">
        <MenuTrigger>Open</MenuTrigger>
        <MenuContent>
          <MenuItem>Rename</MenuItem>
          {Array.from({ length: count }, (__, index) => [
            <MenuSeparator key={`separator-${String(index)}`} />,
            <MenuItem key={`item-${String(index)}`}>Duplicate</MenuItem>,
          ])}
        </MenuContent>
      </Menu>,
    );
    const { layer, panel } = await rested();
    const last = [...panel.querySelectorAll('[role="menuitem"]')].at(-1)!;
    const foot = layer.getBoundingClientRect().bottom - last.getBoundingClientRect().bottom;

    expect(Math.abs(foot - parseFloat(getComputedStyle(panel).paddingBottom))).toBeLessThanOrEqual(
      0.5,
    );
    expect(Math.abs(asked(panel) - panel.getBoundingClientRect().height)).toBeLessThanOrEqual(1);
  });

  describe.each(PANELS)('%s', (__, sheet) => {
    it('counts the fixed margins of a part', async () => {
      const plain = await rest(sheet(<div style={{ blockSize: 100 }} />));
      const spaced = await rest(
        sheet(<div style={{ blockSize: 100, marginBlock: '20px 12px' }} />),
      );

      expect(spaced - plain).toBeCloseTo(32, 0);
    });

    it('counts an auto margin as nothing', async () => {
      const plain = await rest(sheet(<div style={{ blockSize: 100 }} />));
      const pushed = await rest(
        sheet(<div style={{ blockSize: 100, marginBlockStart: 'auto' }} />),
      );

      expect(pushed).toBe(plain);
    });
  });
});

/** The height the sheet rests at, and the sheet closed again. */
async function rest(sheet: ReactNode) {
  const { unmount } = render(sheet);
  const { layer } = await rested();
  const height = parseFloat(layer.style.getPropertyValue('--slotted-sheet-floor'));
  unmount();

  return height;
}

/** The sheet, risen to its rest: laid out, and no travel in flight. */
async function rested() {
  await vi.waitFor(() => {
    expect(document.querySelector('[data-sheet-ready]:not([data-sheet-moving])')).not.toBeNull();
  });
  for (let index = 0; index < 3; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }

  const layer = document.querySelector<HTMLElement>('[data-sheet-ready]')!;

  return { layer, panel: layer.querySelector<HTMLElement>(':scope > [data-sheet-panel]')! };
}

/** The height the sheet asks its panel for. */
function asked(panel: HTMLElement) {
  return parseFloat(panel.style.getPropertyValue('--slotted-sheet-height'));
}
