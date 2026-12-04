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

export const REACT_ROLLING_NUMBER_TOKENS = (rollingNumberTokens as readonly string[]).map(
  (name) => ({
    name,
    purpose: ROLLING_NUMBER_TOKEN_PURPOSES[name] ?? 'Theme-owned RollingNumber decision',
  }),
);

const imports: ReferenceImport = {
  source:
    "import { RollingNumber, RollingNumberDefaultsProvider } from '@slotted/react/rolling-number';",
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
      id: 'rolling-number-react-playground',
      language: 'tsx',
      label: 'Playground',
      source: '<RollingNumber value={orders} />;',
    }),
  },
  {
    id: 'kpi',
    title: 'A KPI that reports on its own',
    note: 'A figure fed every two seconds: the ones roll on each report, and the tens move only when they change.',
    snippet: defineSnippet({
      id: 'rolling-number-react-kpi',
      language: 'tsx',
      label: 'A KPI that reports on its own',
      source: '<RollingNumber value={unitsPicked} />;',
    }),
  },
  {
    id: 'magnitude',
    title: 'Gaining and losing places',
    note: 'From 9 to 10,000 the new places roll up from 0 and the ones keep their column; going back, the extra places leave.',
    snippet: defineSnippet({
      id: 'rolling-number-react-magnitude',
      language: 'tsx',
      label: 'Gaining and losing places',
      source: '<RollingNumber value={backorders} />;',
    }),
  },
  {
    id: 'negative',
    title: 'Crossing zero',
    note: 'A change below zero brings the minus sign, U+2212, as a symbol that does not roll; signDisplay comes from the format.',
    snippet: defineSnippet({
      id: 'rolling-number-react-negative',
      language: 'tsx',
      label: 'Crossing zero',
      source: "<RollingNumber value={change} format={{ signDisplay: 'exceptZero' }} />;",
    }),
  },
  {
    id: 'currency',
    title: 'A currency',
    note: 'format takes the options of Intl.NumberFormat: the currency symbol and the group separators stay still while the digits roll.',
    snippet: defineSnippet({
      id: 'rolling-number-react-currency',
      language: 'tsx',
      label: 'A currency',
      source: "<RollingNumber value={revenue} format={{ style: 'currency', currency: 'USD' }} />;",
    }),
  },
  {
    id: 'decimal',
    title: 'Decimals and units',
    note: 'Each fraction digit has its own column, keyed by its place after the separator; a unit or a percent sign is a symbol.',
    snippet: defineSnippet({
      id: 'rolling-number-react-decimal',
      language: 'tsx',
      label: 'Decimals and units',
      source: "<RollingNumber value={weight} format={{ style: 'unit', unit: 'kilogram' }} />;",
    }),
  },
  {
    id: 'trend',
    title: 'Which way the digits roll',
    note: 'trend="auto" follows the sign of the change; up rolls every digit upward like an odometer, down like a countdown.',
    snippet: defineSnippet({
      id: 'rolling-number-react-trend',
      language: 'tsx',
      label: 'Which way the digits roll',
      source: '<RollingNumber value={reading} trend="up" />;',
    }),
  },
  {
    id: 'interrupt',
    title: 'A change during a roll',
    note: 'A new value that arrives while the digits roll starts from where each strip stands on screen, so nothing jumps back.',
    snippet: defineSnippet({
      id: 'rolling-number-react-interrupt',
      language: 'tsx',
      label: 'A change during a roll',
      source: '<RollingNumber value={scans} />;',
    }),
  },
  {
    id: 'reduced',
    title: 'Without motion',
    note: 'Under prefers-reduced-motion the theme resolves no duration and the digits are replaced in one step; animated={false} does the same for one number.',
    snippet: defineSnippet({
      id: 'rolling-number-react-reduced',
      language: 'tsx',
      label: 'Without motion',
      source: '<RollingNumber value={picked} animated={false} />;',
    }),
  },
  {
    id: 'locale',
    title: 'The locale writes the number',
    note: 'The digits that roll are the locale’s numbering system, and the separators and the currency sit where the locale puts them.',
    snippet: defineSnippet({
      id: 'rolling-number-react-locale',
      language: 'tsx',
      label: 'The locale writes the number',
      source:
        '<SlottedProvider locale="ar-EG">\n  <RollingNumber value={total} format={EUR} />\n</SlottedProvider>;',
    }),
  },
  {
    id: 'composition',
    title: 'Composition and escape hatches',
    note: 'The provider states the format and the trend once; a number that states its own still wins, and every native attribute reaches the data element.',
    snippet: defineSnippet({
      id: 'rolling-number-react-composition',
      language: 'tsx',
      label: 'Composition and escape hatches',
      source:
        '<RollingNumberDefaultsProvider format={EUR} trend="up">\n  <RollingNumber value={booked} />\n</RollingNumberDefaultsProvider>;',
    }),
  },
  {
    id: 'accessibility',
    title: 'What a reader hears',
    note: 'A reader hears the final number once, from the text part; the columns are hidden from assistive technology and left out of a copy.',
    snippet: defineSnippet({
      id: 'rolling-number-react-accessibility',
      language: 'tsx',
      label: 'What a reader hears',
      source: '<RollingNumber value={orders} />;',
    }),
  },
];

export const REACT_ROLLING_NUMBER_DOCS = {
  rollingNumber: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      ['value', 'number | null', '—', 'RollingNumber', 'The number. null draws the placeholder.'],
      [
        'format',
        'Intl.NumberFormatOptions',
        '—',
        'RollingNumber',
        'The options of Intl.NumberFormat: a currency, a percent, a unit, the fraction digits.',
      ],
      [
        'trend',
        "'auto' | 'up' | 'down'",
        'auto',
        'RollingNumber',
        'The direction the digits roll: by the sign of the change, or always one way.',
      ],
      [
        'animated',
        'boolean',
        'true',
        'RollingNumber',
        'false replaces the digits without rolling them.',
      ],
      ['placeholder', 'ReactNode', '—', 'RollingNumber', 'Drawn when value is null.'],
      [
        'render',
        '(props) => ReactNode',
        '—',
        'RollingNumber',
        'Renders a different element with the same props.',
      ],
      ['className', 'string', '—', 'RollingNumber', 'Class names, forwarded untouched.'],
    ]),
    composition: apiRows([
      [
        'RollingNumberDefaultsProvider',
        'Partial<RollingNumberDefaults>',
        '—',
        'Provider',
        'Sets the format, the trend and animated once; an explicit prop still wins.',
      ],
      [
        'render',
        '(props) => ReactNode',
        '—',
        'RollingNumber',
        'Substitutes the element; the props carry data-ui, value and the columns.',
      ],
      ['ref', 'Ref<HTMLDataElement>', '—', 'RollingNumber', 'Reaches the data element.'],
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
        id: 'rolling-number-react-anatomy',
        language: 'tsx',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<data data-ui="rolling-number" data-part="root" data-trend="auto" value="1285">\n  <span data-part="text">1,285</span>\n  <span data-part="number" aria-hidden="true">\n    <span data-part="digit" data-key="i3" data-digit="1">\n      <span data-part="strip">0123456789 0123456789</span>\n    </span>\n    <span data-part="symbol">,</span>\n  </span>\n</data>;',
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
