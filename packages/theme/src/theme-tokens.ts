import { cycleIn } from './cycle';
import type { ThemeDefinition } from './define';
import { SCHEMES, type Scheme } from './recipe';
import { propertyWriteError, tokenReadError, valueReads, writtenProperties } from './rule-policy';
import { hasUnsafeStructuralChar, unsafeValue } from './validate';

const SCOPES = ['base', ...SCHEMES] as const;
/** A name written into a declaration as it stands: no escape, no space, not the reserved `--`. */
const CUSTOM_PROPERTY = /^--[-\w\u{80}-\u{10ffff}]+$/u;

/**
 * Custom properties of the product's own, which no family reads: `base` for one
 * value under every scheme, the schemes for one value under each.
 */
export type ThemeTokens = Readonly<
  Partial<Record<(typeof SCOPES)[number], Readonly<Record<`--${string}`, string>>>>
>;

/** Every name the product's tokens declare. */
export function themeTokenNames(tokens: ThemeTokens = {}): Set<string> {
  return new Set(SCOPES.flatMap((scope) => Object.keys(tokens[scope] ?? {})));
}

/**
 * Every custom property a theme declares outside the library's: in `tokens`,
 * and in the declarations and the `@property` of its rules. It is `undefined`
 * while a rule is a file nobody has read, whose names are unknown.
 */
export function declaredProperties(
  theme: Pick<ThemeDefinition, 'tokens' | 'rules'>,
): ReadonlySet<string> | undefined {
  const names = themeTokenNames(theme.tokens);
  for (const rule of theme.rules ?? []) {
    if (typeof rule !== 'string') return undefined;

    for (const name of writtenProperties(rule)) names.add(name);
  }

  return names;
}

/**
 * Every reason the product's tokens cannot be rendered. A name is refused once,
 * wherever it is written; a name of one scheme is a name of every scheme, since
 * a missing one would show another scheme's value in silence.
 */
export function themeTokenErrors(tokens: ThemeTokens = {}): string[] {
  const names = themeTokenNames(tokens);
  const errors = [
    ...Object.keys(tokens)
      .filter((scope) => !(SCOPES as readonly string[]).includes(scope))
      .map((scope) => `tokens contains ${scope}, which is none of ${SCOPES.join(', ')}`),
    ...[...names].flatMap((name) => nameError(name) ?? placeErrors(tokens, name)),
    ...SCOPES.flatMap((scope) => valueErrors(tokens, scope, names)),
  ];

  return errors.length > 0 ? errors : cycleErrors(tokens);
}

function nameError(name: string): string | undefined {
  if (!CUSTOM_PROPERTY.test(name)) return `tokens ${JSON.stringify(name)} is not a custom property`;
  if (name.startsWith('--_')) return `tokens ${name} is a private property of a family`;
  if (!name.startsWith('--slotted-')) return undefined;

  const unknown = propertyWriteError(name);

  return `tokens ${unknown ?? `${name} is a token of the library, which tokens cannot state`}`;
}

/** A name stands in `base` alone, or in every scheme. */
function placeErrors(tokens: ThemeTokens, name: string): string[] {
  const states = (scope: 'base' | Scheme) => Object.hasOwn(tokens[scope] ?? {}, name);
  const first = SCHEMES.find(states);
  if (first === undefined) return [];
  if (states('base')) return [`tokens base states ${name}, which ${first} states too`];

  return SCHEMES.filter((scheme) => !states(scheme)).map(
    (scheme) => `tokens ${scheme} is missing ${name}, which ${first} states`,
  );
}

function valueErrors(
  tokens: ThemeTokens,
  scope: 'base' | Scheme,
  names: ReadonlySet<string>,
): string[] {
  return Object.entries(tokens[scope] ?? {}).flatMap(([name, value]) => {
    const label = `tokens ${scope} ${name}`;
    if (hasUnsafeStructuralChar(value)) return [unsafeValue(label, 'is', value)];

    return valueReads(value).flatMap((read) => {
      const error = tokenReadError(read.name, read.reader, names);

      return error === undefined ? [] : [`${label}: ${error}`];
    });
  });
}

/** The first cycle, looked for in `base` and then in `base` under each scheme. */
function cycleErrors(tokens: ThemeTokens): string[] {
  for (const scope of SCOPES) {
    const reads = Object.entries({ ...tokens.base, ...tokens[scope] }).map(
      ([name, value]) => [name, new Set(valueReads(value).map((read) => read.name))] as const,
    );
    const cycle = cycleIn(new Map(reads));
    if (cycle !== null) return [`tokens ${scope}: ${cycle.join(' → ')} is a cycle`];
  }

  return [];
}

/**
 * The product's `base` tokens that read one of `changed`, directly or through
 * another base token. A custom property holds the value it had where it was
 * declared, so a scope that changes what one of them reads declares it again.
 */
export function rereadTokens(
  theme: Pick<ThemeDefinition, 'base' | 'tokens'>,
  changed: readonly string[],
): Record<string, string> {
  const own: Readonly<Record<string, string>> = theme.tokens?.base ?? {};
  const base: Readonly<Record<string, string>> = { ...theme.base, ...own };
  const reads = (value: string): boolean =>
    valueReads(value).some(
      ({ name }) => changed.includes(name) || (base[name] !== undefined && reads(base[name])),
    );

  return Object.fromEntries(Object.entries(own).filter(([, value]) => reads(value)));
}
