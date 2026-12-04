import rollingNumberTokens from '@slotted/styles/rolling-number/tokens.json';
import { defineSnippet } from '@slotted/storybook-workbench';
import type {
  AnatomyRow,
  ApiRow,
  ReferenceImport,
  ReferenceSceneMeta,
} from '@slotted/storybook-workbench';

type ApiTuple = readonly [string, string, string, string, string];
const apiRows = (rows: readonly ApiTuple[]): ApiRow[] =>
  rows.map(([name, type, defaultValue, appliesTo, description]) => ({
    name,
    type,
    defaultValue,
    appliesTo,
    description,
  }));

const ROLLING_NUMBER_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-rolling-number-color':
    'The ink of the number. Absent, the color of the text around it.',
};

export const ANGULAR_ROLLING_NUMBER_TOKENS = (rollingNumberTokens as readonly string[]).map(
  (name) => ({
    name,
    purpose: ROLLING_NUMBER_TOKEN_PURPOSES[name] ?? 'Theme-owned RollingNumber decision',
  }),
);

const imports: ReferenceImport = {
  source:
    "import { SlRollingNumber, provideRollingNumberDefaults } from '@slotted/angular/rolling-number';",
  selector: 'data[slRollingNumber]',
  exportAs: 'slRollingNumber',
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'data',
    required: true,
    purpose:
      'The number. Its value attribute holds the number; it carries data-ui="rolling-number" and data-trend.',
  },
  {
    part: 'text',
    element: 'span',
    required: true,
    purpose:
      'The final number as Intl writes it, clipped from view; read by assistive technology and taken by a copy.',
  },
  {
    part: 'number',
    element: 'span',
    required: true,
    purpose: 'The drawn columns, hidden from assistive technology and left out of a copy.',
  },
  {
    part: 'digit',
    element: 'span',
    required: true,
    purpose:
      'One column, keyed by its place (data-key) and resting on data-digit; its invisible resting glyph gives it width and baseline.',
  },
  {
    part: 'strip',
    element: 'span',
    required: true,
    purpose: 'The locale’s ten digits twice, rolled over the column and clipped to the line.',
  },
  {
    part: 'symbol',
    element: 'span',
    required: false,
    purpose: 'A separator, a sign, a currency or a unit, which does not roll.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'One number with every axis on it, driven by the controls below the canvas. Change the value and watch only the changed digits roll.',
    snippet: defineSnippet({
      id: 'rolling-number-angular-playground',
      language: 'angular',
      label: 'Playground',
      source: '<data slRollingNumber [value]="orders"></data>',
    }),
  },
  {
    id: 'kpi',
    title: 'A KPI that reports on its own',
    note: 'A figure fed every two seconds: the ones roll on each report, and the tens move only when they change.',
    snippet: defineSnippet({
      id: 'rolling-number-angular-kpi',
      language: 'angular',
      label: 'A KPI that reports on its own',
      source: '<data slRollingNumber [value]="unitsPicked"></data>',
    }),
  },
  {
    id: 'magnitude',
    title: 'Gaining and losing places',
    note: 'From 9 to 10,000 the new places roll up from 0 and the ones keep their column; going back, the extra places leave.',
    snippet: defineSnippet({
      id: 'rolling-number-angular-magnitude',
      language: 'angular',
      label: 'Gaining and losing places',
      source: '<data slRollingNumber [value]="backorders"></data>',
    }),
  },
  {
    id: 'negative',
    title: 'Crossing zero',
    note: 'A change below zero brings the minus sign, U+2212, as a symbol that does not roll; signDisplay comes from the format.',
    snippet: defineSnippet({
      id: 'rolling-number-angular-negative',
      language: 'angular',
      label: 'Crossing zero',
      source:
        '<data slRollingNumber [value]="change" [format]="{ signDisplay: \'exceptZero\' }"></data>',
    }),
  },
  {
    id: 'currency',
    title: 'A currency',
    note: 'format takes the options of Intl.NumberFormat: the currency symbol and the group separators stay still while the digits roll.',
    snippet: defineSnippet({
      id: 'rolling-number-angular-currency',
      language: 'angular',
      label: 'A currency',
      source:
        '<data slRollingNumber [value]="revenue" [format]="{ style: \'currency\', currency: \'USD\' }"></data>',
    }),
  },
  {
    id: 'decimal',
    title: 'Decimals and units',
    note: 'Each fraction digit has its own column, keyed by its place after the separator; a unit or a percent sign is a symbol.',
    snippet: defineSnippet({
      id: 'rolling-number-angular-decimal',
      language: 'angular',
      label: 'Decimals and units',
      source:
        '<data slRollingNumber [value]="weight" [format]="{ style: \'unit\', unit: \'kilogram\' }"></data>',
    }),
  },
  {
    id: 'trend',
    title: 'Which way the digits roll',
    note: 'trend="auto" follows the sign of the change; up rolls every digit upward like an odometer, down like a countdown.',
    snippet: defineSnippet({
      id: 'rolling-number-angular-trend',
      language: 'angular',
      label: 'Which way the digits roll',
      source: '<data slRollingNumber [value]="reading" trend="up"></data>',
    }),
  },
  {
    id: 'interrupt',
    title: 'A change during a roll',
    note: 'A new value that arrives while the digits roll starts from where each strip stands on screen, so nothing jumps back.',
    snippet: defineSnippet({
      id: 'rolling-number-angular-interrupt',
      language: 'angular',
      label: 'A change during a roll',
      source: '<data slRollingNumber [value]="scans"></data>',
    }),
  },
  {
    id: 'reduced',
    title: 'Without motion',
    note: 'Under prefers-reduced-motion the theme resolves no duration and the digits are replaced in one step; animated={false} does the same for one number.',
    snippet: defineSnippet({
      id: 'rolling-number-angular-reduced',
      language: 'angular',
      label: 'Without motion',
      source: '<data slRollingNumber [value]="picked" [animated]="false"></data>',
    }),
  },
  {
    id: 'locale',
    title: 'The locale writes the number',
    note: 'The digits that roll are the locale’s numbering system, and the separators and the currency sit where the locale puts them.',
    snippet: defineSnippet({
      id: 'rolling-number-angular-locale',
      language: 'ts',
      label: 'The locale writes the number',
      source: "providers: [provideSlotted({ locale: 'ar-EG' })];",
    }),
  },
  {
    id: 'composition',
    title: 'Composition and escape hatches',
    note: 'The provider states the format and the trend once; a number that states its own still wins, and every native attribute reaches the data element.',
    snippet: defineSnippet({
      id: 'rolling-number-angular-composition',
      language: 'ts',
      label: 'Composition and escape hatches',
      source: "providers: [provideRollingNumberDefaults({ format: EUR, trend: 'up' })];",
    }),
  },
  {
    id: 'accessibility',
    title: 'What a reader hears',
    note: 'A reader hears the final number once, from the text part; the columns are hidden from assistive technology and left out of a copy.',
    snippet: defineSnippet({
      id: 'rolling-number-angular-accessibility',
      language: 'angular',
      label: 'What a reader hears',
      source: '<data slRollingNumber [value]="orders"></data>',
    }),
  },
];

export const ANGULAR_ROLLING_NUMBER_DOCS = {
  rollingNumber: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      ['value', 'number | null', '—', 'slRollingNumber', 'The number. null draws the placeholder.'],
      [
        'format',
        'Intl.NumberFormatOptions',
        '—',
        'slRollingNumber',
        'The options of Intl.NumberFormat: a currency, a percent, a unit, the fraction digits.',
      ],
      [
        'trend',
        "'auto' | 'up' | 'down'",
        'auto',
        'slRollingNumber',
        'The direction the digits roll: by the sign of the change, or always one way.',
      ],
      [
        'animated',
        'boolean',
        'true',
        'slRollingNumber',
        'false replaces the digits without rolling them.',
      ],
    ]),
    composition: apiRows([
      [
        'provideRollingNumberDefaults',
        '(defaults: Partial<RollingNumberDefaults>) => Provider',
        '—',
        'Provider',
        'Sets the format, the trend and animated once; an explicit input still wins.',
      ],
      [
        'data[slRollingNumber]',
        'selector',
        '—',
        'slRollingNumber',
        'The component is written on the page’s own data element.',
      ],
      [
        'content',
        'projected',
        '—',
        'slRollingNumber',
        'Drawn as the placeholder when value is null.',
      ],
    ]),
    accessibility: [
      'The root is the HTML data element, whose value attribute carries the number for a machine.',
      'A reader hears the final number once, from the text part; the rolling columns are hidden from assistive technology, so no intermediate digit is read.',
      'Nothing is announced when the number changes: there is no live region, because the application decides which changes are worth an interruption.',
      'A copy takes the final number from the text part; the columns are left out of a selection.',
      'Under prefers-reduced-motion the theme resolves no duration, and the digits are replaced without motion.',
    ],
    snippets: [
      defineSnippet({
        id: 'rolling-number-angular-anatomy',
        language: 'angular',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<data data-ui="rolling-number" data-part="root" data-trend="auto" value="1285">\n  <span data-part="text">1,285</span>\n  <span data-part="number" aria-hidden="true">\n    <span data-part="digit" data-key="i3" data-digit="1">\n      <span data-part="strip">0123456789 0123456789</span>\n    </span>\n    <span data-part="symbol">,</span>\n  </span>\n</data>',
      }),
      defineSnippet({
        id: 'rolling-number-theming',
        language: 'css',
        label: 'Retuning RollingNumber for an application',
        source:
          "[data-ui='rolling-number'] {\n  --slotted-rolling-number-color: var(--slotted-text-strong);\n}",
      }),
    ],
  },
} as const;
