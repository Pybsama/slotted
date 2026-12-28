import { render } from '@testing-library/react';
import { applyTheme, defineTheme, recipes } from '@slotted/theme';
import { userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import values from '../../../themes/src/default/values.json';
import { TextField } from '../text-field';

/**
 * The clear button of a field leaves by fading under `hidden`, for as long as
 * `--slotted-duration-short`. A theme states how a part leaves through that
 * state, as it states how the part arrives.
 */
describe('a theme rule on the [hidden] state of a part', () => {
  let dispose = () => {};

  afterEach(() => dispose());

  it.each([
    ['keeps the exit of the family without the rule', [], 'held'],
    [
      'takes the part away in the next frame with transition: none',
      ['[data-ui="text-field"] > [data-part="clear"][hidden] { transition: none; }'],
      'none',
    ],
  ])('%s', async (_, rules, display) => {
    dispose = applyTheme(theme(rules));
    render(
      <div data-slotted-theme="hidden-part" style={{ ['--slotted-duration-short' as never]: '2s' }}>
        <TextField clearable defaultValue="Northwind" aria-label="Customer" />
      </div>,
    );
    const clear = document.querySelector<HTMLElement>('[data-part="clear"]')!;
    const drawn = getComputedStyle(clear).display;

    await userEvent.click(clear);
    await new Promise((resolve) => requestAnimationFrame(resolve));

    expect(drawn).not.toBe('none');
    expect(clear.hidden).toBe(true);
    expect(getComputedStyle(clear).display).toBe(display === 'none' ? 'none' : drawn);
  });
});

function theme(rules: string[]) {
  return defineTheme({
    ...(values as object),
    name: 'hidden-part',
    seeds: {
      accent: '#2563eb',
      neutral: '#64748b',
      success: '#15803d',
      info: 'oklch(0.6 0.15 255)',
      warning: '#facc15',
      danger: '#dc2626',
    },
    recipe: recipes.standard,
    rules,
  } as Parameters<typeof defineTheme>[0]);
}
