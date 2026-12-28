import { applyTheme, defineTheme, recipes, renderTheme } from '@slotted/theme';
import { render } from '@testing-library/react';
import { cdp } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import values from '../../../themes/src/default/values.json';
import { ThemeScope } from './theme-scope';

const LIGHT = 'oklch(0.62 0.15 255)';
const DARK = 'oklch(0.74 0.13 255)';
const HIGH_CONTRAST = 'oklch(0.45 0.2 255)';

const theme = defineTheme({
  ...(values as object),
  name: 'acme-tokens',
  seeds: {
    accent: '#1d4ed8',
    neutral: '#64748b',
    success: '#15803d',
    info: 'oklch(0.6 0.15 255)',
    warning: '#facc15',
    danger: '#dc2626',
  },
  recipe: recipes.standard,
  tokens: {
    base: {
      '--acme-lane-gap': '12px',
      '--acme-lane-line': '1px solid var(--acme-stage-new)',
      '--acme-lane-height': 'calc(var(--slotted-control-height-md) * 2)',
    },
    light: { '--acme-stage-new': LIGHT },
    dark: { '--acme-stage-new': DARK },
    'high-contrast': { '--acme-stage-new': HIGH_CONTRAST },
  },
} as Parameters<typeof defineTheme>[0]);

/**
 * The names a product adds to its theme follow the scheme as the library's do,
 * on the element that carries the theme and below it, whether the theme comes
 * from the compiled file or from `applyTheme`.
 */
describe.each([
  ['the compiled stylesheet', compiled],
  ['applyTheme', () => applyTheme(theme)],
])('the tokens of a product, from %s', (_, apply) => {
  let dispose = () => {};

  afterEach(async () => {
    dispose();
    await prefer(null);
  });

  it.each([
    ['light', null, LIGHT],
    ['dark', null, DARK],
    ['high-contrast', null, HIGH_CONTRAST],
    ['system', 'light', LIGHT],
    ['system', 'dark', DARK],
  ] as const)('take the %s scheme, the system preferring %s', async (scheme, system, stage) => {
    dispose = apply();
    await prefer(system);
    render(
      <ThemeScope data-testid="root" scheme={scheme} theme="acme-tokens">
        <div data-testid="below" />
      </ThemeScope>,
    );

    for (const id of ['root', 'below']) {
      expect(value(id, '--acme-stage-new')).toBe(stage);
      expect(value(id, '--acme-lane-line')).toBe(`1px solid ${stage}`);
      expect(value(id, '--acme-lane-gap')).toBe('12px');
    }
  });

  it('follow the nearest scheme, density and theme element', () => {
    dispose = apply();
    render(
      <ThemeScope density="comfortable" scheme="light" theme="acme-tokens">
        <ThemeScope data-testid="nested-theme" scheme="dark" theme="acme-tokens">
          <div data-testid="in-nested-theme" />
        </ThemeScope>
        <ThemeScope data-testid="nested-scheme" scheme="dark">
          <ThemeScope data-testid="light-again" scheme="light" />
        </ThemeScope>
        <ThemeScope data-testid="dense" density="dense" />
        <div data-testid="outer" />
      </ThemeScope>,
    );

    for (const id of ['nested-theme', 'in-nested-theme', 'nested-scheme']) {
      expect(value(id, '--acme-stage-new')).toBe(DARK);
      expect(value(id, '--acme-lane-line')).toBe(`1px solid ${DARK}`);
    }
    expect(value('light-again', '--acme-lane-line')).toBe(`1px solid ${LIGHT}`);
    for (const id of ['outer', 'dense'])
      expect(value(id, '--acme-lane-height')).toBe(
        `calc(${value(id, '--slotted-control-height-md')} * 2)`,
      );
    expect(value('dense', '--acme-lane-height')).not.toBe(value('outer', '--acme-lane-height'));
  });

  it('take the scheme of an ancestor outside the theme', () => {
    dispose = apply();
    render(
      <div data-slotted-scheme="dark">
        <div data-slotted-theme="acme-tokens" data-testid="root" />
      </div>,
    );

    expect(value('root', '--acme-stage-new')).toBe(DARK);
  });
});

function compiled(): () => void {
  const style = document.createElement('style');
  style.textContent = renderTheme(theme);
  document.head.append(style);

  return () => style.remove();
}

async function prefer(scheme: 'light' | 'dark' | null): Promise<void> {
  const features = scheme === null ? [] : [{ name: 'prefers-color-scheme', value: scheme }];
  await cdp().send('Emulation.setEmulatedMedia', { features });
}

function value(id: string, property: string): string {
  const element = document.querySelector(`[data-testid="${id}"]`)!;

  return getComputedStyle(element).getPropertyValue(property).trim();
}
