import { describe, expect, it } from 'vitest';

import { ruleErrors } from './rule-policy';
import { processRules, splitTopLevel } from './rules';

describe('splitTopLevel', () => {
  it('keeps braces inside strings and drops top-level comments', () => {
    const css = `/* a } */ [data-ui='card']::before { content: "}"; }\n@media (width > 1px) { [data-ui='card'] { gap: 0; } }`;
    expect(splitTopLevel(css)).toEqual([
      `[data-ui='card']::before { content: "}"; }`,
      `@media (width > 1px) { [data-ui='card'] { gap: 0; } }`,
    ]);
  });

  it('refuses a closing brace with nothing open, so it cannot close the @scope around it', () => {
    expect(() => splitTopLevel('.a { color: red; } } .evil { color: blue; }')).toThrow(
      /unbalanced `\}`/,
    );
  });

  it('refuses a rule left with an open brace at the end', () => {
    expect(() => splitTopLevel('.a { color: red;')).toThrow(/unclosed `\{`/);
  });

  it('refuses a rule left with an open string at the end', () => {
    expect(() => splitTopLevel('.a { content: "x; } .b { }')).toThrow(/unterminated string/);
  });

  it('reads an escaped brace as part of the selector, so it cannot hide a closing brace', () => {
    expect(splitTopLevel('.a\\{ { color: red; }')).toEqual(['.a\\{ { color: red; }']);
    expect(() => splitTopLevel('.a\\{ } .b\\{ } [data-ui="button"]{color:red}')).toThrow(
      /unbalanced `\}`/,
    );
  });

  it('refuses a rule that ends in an escape, which would swallow the character after it', () => {
    expect(() => splitTopLevel('.a { color: red; } \\')).toThrow(/dangling escape/);
  });

  it('ends a string at an unescaped newline, as CSS does, and refuses it as unterminated', () => {
    expect(() =>
      splitTopLevel('[data-ui="card"] { content: "a\n} [data-ui="button"] { color: red; } "; }'),
    ).toThrow(/unterminated string/);
    expect(splitTopLevel('.a { content: "a\\\nb"; }')).toEqual(['.a { content: "a\\\nb"; }']);
  });

  it('refuses a rule left with an open comment at the end', () => {
    expect(() => splitTopLevel('.a { color: red; } /* unterminated')).toThrow(
      /unterminated comment/,
    );
  });
});

describe('processRules', () => {
  it('hoists keyframes with the theme prefix and rewrites the references to them', () => {
    const { hoisted, body } = processRules('aura', [
      `@keyframes pulse { from { opacity: 0; } to { opacity: 1; } }
       [data-ui='badge'] { animation: pulse 1s infinite; animation-name: pulse; }
       @font-face { font-family: X; src: url(x.woff2); }`,
    ]);
    expect(hoisted).toEqual([
      '@keyframes slotted-aura-pulse { from { opacity: 0; } to { opacity: 1; } }',
      '@font-face { font-family: X; src: url(x.woff2); }',
    ]);
    expect(body).toBe(
      "[data-ui='badge'] { animation: slotted-aura-pulse 1s infinite; animation-name: slotted-aura-pulse; }",
    );
  });
});

describe('the [hidden] state of a part', () => {
  it.each([
    `[data-ui="text-field"] > [data-part="clear"][hidden] { transition: none; }`,
    `[data-ui="text-field"] > [HIDDEN][data-part="clear"] { opacity: 0; }`,
    `[data-ui="text-field"] > :is([data-part="clear"], [data-part="copy"])[hidden] { scale: 1; }`,
    `[data-ui="text-field"] > [data-part="clear"]:is([hidden]) { scale: 1; }`,
    `[data-ui="text-field"] > [data-part="clear"]:not([hidden]) { display: grid; }`,
    `[data-ui="text-field"]:has(> [data-part="clear"][hidden]) { display: grid; }`,
    `[data-part="clear"] { &[hidden] { scale: 1; } }`,
    `[data-part="clear"] { @media (width > 1px) { &[hidden] { scale: 1; } } }`,
  ])('is selected on a compound that names the part: %s', (rule) => {
    expect(ruleErrors(rule)).toEqual([]);
  });

  it.each([
    `[hidden] { opacity: 0; }`,
    `[data-ui="text-field"][hidden] { opacity: 0; }`,
    `[data-ui="text-field"] [data-part][hidden] { opacity: 0; }`,
    `[data-ui="text-field"] > :is([data-part="clear"], [data-ui="icon"])[hidden] { opacity: 0; }`,
    `[data-ui="text-field"]:not([hidden]) { opacity: 0; }`,
    `[data-ui="text-field"] { &[hidden] { opacity: 0; } }`,
    `[data-ui="text-field"]:has([hidden]) { opacity: 0; }`,
  ])('is refused without the part’s name: %s', (rule) => {
    expect(ruleErrors(rule).map((error) => error.message)).toEqual([
      '[hidden]: the state of a part, selected only on a compound that names one with data-part',
    ]);
  });

  it.each(['[hidden="until-found"]', '[hidden=""]', '[hidden^="u"]'])(
    'is refused with a value: %s',
    (state) => {
      const errors = ruleErrors(`[data-part="clear"]${state} { opacity: 0; }`);

      expect(errors.map((error) => error.message)).toEqual([
        `${state}: [hidden] is a public state only as a bare attribute`,
      ]);
    },
  );

  it('opens no other attribute outside data-*', () => {
    const [error, ...rest] = ruleErrors(`[data-part="clear"][aria-expanded="true"] { gap: 0; }`);

    expect(error!.message).toMatch(/an attribute outside data-\* is not a public selector/);
    expect(rest).toEqual([]);
  });

  it.each([
    ['display', `[data-part="clear"][hidden] { display: flex; }`],
    ['DISPLAY', `[data-part="clear"][hidden] { DISPLAY: flex; }`],
    ['all', `[data-part="clear"][hidden] { all: unset; }`],
    ['display', `[data-part="copy"], [data-part="clear"]:is([hidden]) { display: flex; }`],
    ['display', `[data-part="clear"][hidden] { @media (width > 1px) { display: flex; } }`],
    ['display', `[data-part="clear"][hidden] { &:hover { display: flex; } }`],
    ['display', `[data-part="clear"] { &[hidden] { display: flex; } }`],
  ])('never draws the part it selects: %s in %s', (property, rule) => {
    expect(ruleErrors(rule).map((error) => error.message)).toEqual([
      `${property}: a rule that selects [hidden] cannot draw the part that left`,
    ]);
  });
});
