import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { defineTheme, extendTheme, type ThemeDefinition } from './define';
import { recipes } from './recipes';
import { renderTheme } from './render';
import { SCHEMES } from './recipe';
import type { ThemeTokens } from './theme-tokens';

const values = JSON.parse(
  readFileSync(join(import.meta.dirname, '../../themes/src/default/values.json'), 'utf8'),
) as Omit<ThemeDefinition, 'name' | 'seeds' | 'recipe'>;

const TOKENS: ThemeTokens = {
  base: { '--acme-lane-gap': '12px' },
  light: { '--acme-stage-new': 'oklch(0.62 0.15 255)' },
  dark: { '--acme-stage-new': 'oklch(0.74 0.13 255)' },
  'high-contrast': { '--acme-stage-new': 'oklch(0.45 0.2 255)' },
};

describe('the tokens a theme declares for the product', () => {
  const css = renderTheme(theme({ tokens: TOKENS }));

  it('are written in the block of their scheme, and in the root for the base', () => {
    const written = Object.fromEntries(
      SCHEMES.map((scheme) => [scheme, schemeBlock(css, scheme).match(/--acme-stage-new: .*;/g)]),
    );

    expect(written).toEqual({
      light: ['--acme-stage-new: oklch(0.62 0.15 255);'],
      dark: ['--acme-stage-new: oklch(0.74 0.13 255);'],
      'high-contrast': ['--acme-stage-new: oklch(0.45 0.2 255);'],
    });
    expect(rootBlock(css)).toContain('--acme-lane-gap: 12px;');
    expect(css.match(/--acme-lane-gap/g)).toHaveLength(1);
  });

  it('follow the operating system under the system scheme', () => {
    const query = css.indexOf('@media (prefers-color-scheme: dark)');

    expect(schemeBlock(css, 'system')).toContain('--acme-stage-new: oklch(0.62 0.15 255);');
    expect(schemeBlock(css.slice(query), 'system')).toContain(
      '--acme-stage-new: oklch(0.74 0.13 255);',
    );
  });

  it('are declared again where a scope changes what a base one reads', () => {
    const again = renderTheme(
      theme({
        tokens: {
          ...TOKENS,
          base: {
            '--acme-line': '1px solid var(--slotted-border-subtle)',
            '--acme-line-new': '1px solid var(--acme-stage-new)',
            '--acme-line-seed': '1px solid var(--slotted-seed-accent)',
            '--acme-card': 'calc(var(--slotted-control-radius) + 2px)',
            '--acme-lane': 'calc(var(--slotted-control-height-md) * 2)',
            '--acme-lane-pair': 'calc(var(--acme-lane) * 2)',
            '--acme-lane-gap': 'var(--slotted-space-2)',
          },
        },
      }),
    );
    const names = (block: string) => [...new Set(block.match(/--acme-[a-z-]+(?=:)/g))].sort();
    const own = ['--acme-line', '--acme-line-new', '--acme-line-seed', '--acme-stage-new'];

    expect(names(rootBlock(again))).toHaveLength(7);
    expect(names(schemeBlock(again, 'dark'))).toEqual(own);
    expect(names(schemeBlock(again, 'system'))).toEqual(own);
    expect(names(axisBlock(again, 'data-slotted-density="compact"'))).toEqual([
      '--acme-lane',
      '--acme-lane-pair',
    ]);
    expect(names(axisBlock(again, 'data-slotted-corners="round"'))).toEqual(['--acme-card']);
  });
});

describe('a token of the product', () => {
  it.each<[string, ThemeTokens, string]>([
    [
      'a name the contract does not declare',
      everyScheme('--slotted-stage-new'),
      'tokens --slotted-stage-new is not a token; the nearest is --slotted-',
    ],
    [
      'a token of the library',
      everyScheme('--slotted-surface'),
      'tokens --slotted-surface is a token of the library, which tokens cannot state',
    ],
    [
      'a private property',
      everyScheme('--_stage'),
      'tokens --_stage is a private property of a family',
    ],
    [
      'a name that is not a custom property',
      everyScheme('stage-new' as '--stage-new'),
      'tokens "stage-new" is not a custom property',
    ],
    [
      'a name that would close the block',
      everyScheme('--a: 0; } * {'),
      'tokens "--a: 0; } * {" is not a custom property',
    ],
    [
      'a name missing from one scheme',
      { light: { '--acme-a': 'red' }, 'high-contrast': { '--acme-a': 'red' } },
      'tokens dark is missing --acme-a, which light states',
    ],
    [
      'a name stated for every scheme and by scheme',
      { ...everyScheme('--acme-a'), base: { '--acme-a': 'red' } },
      'tokens base states --acme-a, which light states too',
    ],
    [
      'a scheme no theme has',
      { system: { '--acme-a': 'red' } } as ThemeTokens,
      'tokens contains system, which is none of base, light, dark, high-contrast',
    ],
    [
      'a value that could close the block',
      { base: { '--acme-a': 'red; } * { color: red' } },
      'tokens base --acme-a is "red; } * { color: red", which contains an unquoted ;, { or }',
    ],
    [
      'a value that reads an unknown token',
      { base: { '--acme-a': 'var(--slotted-surfac)' } },
      'tokens base --acme-a: var(--slotted-surfac) is not a token; the nearest is --slotted-surface',
    ],
    [
      'a value that reads a private property',
      { base: { '--acme-a': 'v\\61r(--_ink)' } },
      'tokens base --acme-a: var(--_ink) reads a private property of a family',
    ],
    [
      'a value that reads a name the theme does not declare',
      { base: { '--acme-a': 'var(--acme-stag)', '--acme-stage': 'red' } },
      'tokens base --acme-a: var(--acme-stag) is not a token of the theme; the nearest is --acme-stage',
    ],
    [
      'a cycle',
      { ...everyScheme('--acme-a', 'var(--acme-b)'), base: { '--acme-b': 'var(--acme-a)' } },
      'tokens light: --acme-b → --acme-a → --acme-b is a cycle',
    ],
  ])('is refused for %s', (_, tokens, message) => {
    expect(refusal({ tokens })).toContain(message);
  });

  it('reports a wrong name once, not once per scheme', () => {
    expect(refusal({ tokens: everyScheme('--_stage') }).match(/--_stage/g)).toHaveLength(1);
  });

  it('reads a contract token, a seed and another token of the product', () => {
    const tokens = {
      ...everyScheme('--acme-a', 'color-mix(in oklab, var(--slotted-seed-accent), var(--acme-b))'),
      base: { '--acme-b': 'var(--slotted-surface)', '--Acme-é_1': 'url("a;b.svg")' },
    } as ThemeTokens;

    expect(() => theme({ tokens })).not.toThrow();
  });
});

describe('extendTheme over tokens of the product', () => {
  it('merges by name in each scheme', () => {
    const child = extendTheme(
      theme({ tokens: TOKENS }),
      { tokens: { base: { '--acme-lane-row': '4px' }, dark: { '--acme-stage-new': 'red' } } },
      { name: 'child' },
    );

    expect(child.tokens).toEqual({
      ...TOKENS,
      base: { '--acme-lane-gap': '12px', '--acme-lane-row': '4px' },
      dark: { '--acme-stage-new': 'red' },
    });
  });
});

describe('a theme rule over the names of the product', () => {
  const read = `[data-ui='badge'] { color: var(--acme-stage-new); }`;

  it('reads a token the theme declares', () => {
    expect(() => theme({ tokens: TOKENS, rules: [read] })).not.toThrow();
  });

  it.each([
    ['writes', `[data-ui='card'] { --acme-ink: red; }`],
    ['writes in a keyframe', `@keyframes glow { to { --acme-ink: red; } }`],
    ['registers', `@property --acme-ink { syntax: '*'; inherits: true; }`],
  ])('reads a property another rule %s', (_, write) => {
    expect(() =>
      theme({ rules: [`[data-ui='badge'] { color: var(--acme-ink); }`, write] }),
    ).not.toThrow();
  });

  it('is refused for a name nothing declares, naming the nearest', () => {
    const rules = [`[data-ui='badge'] {\n  color: var(--acme-stage-nwe, red);\n}`];

    expect(refusal({ tokens: TOKENS, rules })).toContain(
      "rules[0]:2 [data-ui='badge']: var(--acme-stage-nwe) is not a token of the theme; the nearest is --acme-stage-new",
    );
    expect(refusal({ rules })).toContain(
      'var(--acme-stage-nwe) is not a token of the theme; declare it in tokens',
    );
  });

  it('is left to the build while another rule is a file it has not read', () => {
    const rules = [read, new URL('https://example.test/rules.css')];

    expect(() => theme({ rules })).not.toThrow();
  });
});

function theme(overrides: Partial<ThemeDefinition>) {
  return defineTheme({
    ...values,
    name: 'acme',
    seeds: {
      accent: '#1d4ed8',
      neutral: '#64748b',
      success: '#15803d',
      info: 'oklch(0.6 0.15 255)',
      warning: '#facc15',
      danger: '#dc2626',
    },
    recipe: recipes.standard,
    ...overrides,
  });
}

function refusal(overrides: Partial<ThemeDefinition>): string {
  try {
    theme(overrides);
  } catch (error) {
    return (error as Error).message;
  }

  return '';
}

function everyScheme(name: `--${string}`, value = 'red'): ThemeTokens {
  return Object.fromEntries(SCHEMES.map((scheme) => [scheme, { [name]: value }]));
}

/** The body of the first block that starts at or after `from`. */
function bodyAt(css: string, from: number): string {
  const open = css.indexOf('{', from);

  return css.slice(open, css.indexOf('}', open));
}

function rootBlock(css: string): string {
  return bodyAt(css, css.indexOf('[data-slotted-theme="acme"] {'));
}

/** The declarations of one scheme: the style rule that sets its `color-scheme`. */
function schemeBlock(css: string, scheme: string): string {
  const scope = css.indexOf(
    `@scope ([data-slotted-theme="acme"][data-slotted-scheme="${scheme}"],`,
  );

  return bodyAt(css, css.indexOf('[data-slotted-seeds]', scope));
}

function axisBlock(css: string, attribute: string): string {
  return bodyAt(css, css.indexOf(`[data-slotted-theme="acme"][${attribute}]`));
}
