import amountTokens from '@slotted/styles/amount/tokens.json';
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

const AMOUNT_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-amount-color':
    'The ink of a sum with no tone. Absent, the color of the text around it.',
  '--slotted-amount-success-color':
    'The ink of a sum whose sign is good news. Absent, the success tone’s text.',
  '--slotted-amount-danger-color':
    'The ink of a sum whose sign is bad news. Absent, the danger tone’s text.',
  '--slotted-amount-secondary-color':
    'The ink of the currency, separator, cents and compact suffix. Absent, the sum’s ink; muted under integer emphasis.',
  '--slotted-amount-secondary-font-size':
    'The size of the secondary parts, relative to the sum. Absent, 1em; 0.75em under integer emphasis.',
  '--slotted-amount-display-font-weight': 'The weight of the lg and xl steps. Absent, semibold.',
  '--slotted-amount-font-size-sm': 'The sm step. Absent, the theme’s sm text.',
  '--slotted-amount-font-size-md': 'The md step. Absent, the theme’s md text.',
  '--slotted-amount-font-size-lg': 'The lg step. Absent, the theme’s 2xl text.',
  '--slotted-amount-font-size-xl': 'The xl step. Absent, the theme’s 4xl text.',
};

export const ANGULAR_AMOUNT_TOKENS = (amountTokens as readonly string[]).map((name) => ({
  name,
  purpose: AMOUNT_TOKEN_PURPOSES[name] ?? 'Theme-owned Amount decision',
}));

const imports: ReferenceImport = {
  source: "import { SlAmount, provideAmountDefaults } from '@slotted/angular/amount';",
  selector: 'data[slAmount]',
  exportAs: 'slAmount',
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'data',
    required: true,
    purpose:
      'The sum. Its value attribute holds the number in major units; it carries data-ui="amount", the axes, data-sign and data-tone, and every native attribute the consumer passes.',
  },
  {
    part: 'sign',
    element: 'span',
    required: false,
    purpose: 'The minus sign U+2212, the plus, or the parentheses of an accounting negative.',
  },
  {
    part: 'currency',
    element: 'span',
    required: false,
    purpose: 'The symbol, code or name of the currency, on the side the locale puts it.',
  },
  {
    part: 'integer',
    element: 'span',
    required: true,
    purpose: 'The whole units, with the locale’s group separators inside.',
  },
  {
    part: 'decimal',
    element: 'span',
    required: false,
    purpose: 'The decimal separator of the locale. Absent for a currency without minor units.',
  },
  {
    part: 'fraction',
    element: 'span',
    required: false,
    purpose: 'The minor units.',
  },
  {
    part: 'compact',
    element: 'span',
    required: false,
    purpose: 'The suffix of a compact figure, such as M or mi.',
  },
  {
    part: 'pad',
    element: 'span',
    required: false,
    purpose:
      'The separator and zeros reserved for alignFraction: invisible, hidden from assistive technology, and left out of a copy.',
  },
  {
    part: 'full',
    element: 'span',
    required: false,
    purpose:
      'The whole value of a compact figure, clipped from view and read in place of the rounding.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'One sum with every axis on it, driven by the controls below the canvas. Change the currency and watch the minor units and the side of the symbol follow it.',
    snippet: defineSnippet({
      id: 'amount-angular-playground',
      language: 'angular',
      label: 'Playground',
      source: '<data slAmount [value]="3410.25" currency="USD"></data>',
    }),
  },
  {
    id: 'currencies',
    title: 'Each currency keeps its own minor units',
    note: 'Yen draws no cents and the Bahraini dinar draws three places, because ISO 4217 says so; no prop states the digits for an ordinary sum.',
    snippet: defineSnippet({
      id: 'amount-angular-currencies',
      language: 'angular',
      label: 'Each currency keeps its own minor units',
      source:
        '<data slAmount [value]="5200" currency="JPY"></data>\n<data slAmount [value]="13.125" currency="BHD"></data>',
    }),
  },
  {
    id: 'sign',
    title: 'The sign',
    note: 'A fall is drawn with the minus sign U+2212, as wide as the plus in tabular figures. exceptZero signs every change but a sum that went nowhere.',
    snippet: defineSnippet({
      id: 'amount-angular-sign',
      language: 'angular',
      label: 'The sign',
      source: '<data slAmount [value]="-4.35" currency="USD" signDisplay="exceptZero"></data>',
    }),
  },
  {
    id: 'accounting',
    title: 'An accounting negative',
    note: 'currencySign="accounting" writes a negative in parentheses where the locale does; the parentheses are the sign part, so a stylesheet treats them as one.',
    snippet: defineSnippet({
      id: 'amount-angular-accounting',
      language: 'angular',
      label: 'An accounting negative',
      source: '<data slAmount [value]="-2150.75" currency="USD" currencySign="accounting"></data>',
    }),
  },
  {
    id: 'unit',
    title: 'A ledger in minor units',
    note: 'unit="minor" reads the value as an integer of the currency’s minor unit: 124000 is R$ 1.240,00 and 52000 yen stays 52,000, so no sum goes through a float.',
    snippet: defineSnippet({
      id: 'amount-angular-unit',
      language: 'angular',
      label: 'A ledger in minor units',
      source: '<data slAmount [value]="124000" unit="minor" currency="BRL"></data>',
    }),
  },
  {
    id: 'compact',
    title: 'A compact figure',
    note: 'A compact figure is a rounding: the tooltip and the screen reader get the whole value, and a copy takes the figure the eye saw.',
    snippet: defineSnippet({
      id: 'amount-angular-compact',
      language: 'angular',
      label: 'A compact figure',
      source:
        '<data slAmount [value]="4831220.4" currency="USD" notation="compact" size="lg"></data>',
    }),
  },
  {
    id: 'emphasis',
    title: 'Integer emphasis',
    note: 'emphasis="integer" keeps the whole units at full size and draws the currency, the separator and the cents a step down, on the same baseline.',
    snippet: defineSnippet({
      id: 'amount-angular-emphasis',
      language: 'angular',
      label: 'Integer emphasis',
      source:
        '<data slAmount [value]="128406.9" currency="USD" size="xl" emphasis="integer"></data>',
    }),
  },
  {
    id: 'tone',
    title: 'Tone by valence',
    note: 'goodWhen states which way is good news: a rise in costs is danger and a fall in returns is success. Without it a sum carries no tone, and the sign is drawn in every tone.',
    snippet: defineSnippet({
      id: 'amount-angular-tone',
      language: 'angular',
      label: 'Tone by valence',
      source:
        '<data slAmount [value]="3120.4" currency="USD" signDisplay="exceptZero" goodWhen="down"></data>',
    }),
  },
  {
    id: 'column',
    title: 'A column of mixed currencies',
    note: 'alignFraction reserves the separator and the zeros a sum does not draw, invisibly, so the decimal separators of yen, euro, dollar and dinar stand on one vertical line.',
    snippet: defineSnippet({
      id: 'amount-angular-column',
      language: 'angular',
      label: 'A column of mixed currencies',
      source:
        '<data slAmount [value]="1864000" currency="JPY" currencyDisplay="code" [alignFraction]="3"></data>',
    }),
  },
  {
    id: 'sizes',
    title: 'Sizes',
    note: 'inherit, the default, takes the type of the sentence or the cell around it. sm, md, lg and xl are steps of the type scale for a sum that stands on its own.',
    snippet: defineSnippet({
      id: 'amount-angular-sizes',
      language: 'angular',
      label: 'Sizes',
      source: '<data slAmount [value]="2099.32" currency="USD" size="lg"></data>',
    }),
  },
  {
    id: 'locale',
    title: 'The locale writes the sum',
    note: 'The locale in force decides the separators, the side of the currency and the digits: de-DE writes the euro after the number, ar-EG writes its own digits and keeps the run isolated.',
    snippet: defineSnippet({
      id: 'amount-angular-locale',
      language: 'ts',
      label: 'The locale writes the sum',
      source: "providers: [provideSlotted({ locale: 'de-DE' })];",
    }),
  },
  {
    id: 'content',
    title: 'Content the application chose',
    note: 'Fifteen digits on one line, a unit price with four fraction digits, and the placeholder the application draws where there is no value yet.',
    snippet: defineSnippet({
      id: 'amount-angular-content',
      language: 'angular',
      label: 'Content the application chose',
      source:
        '<data slAmount [value]="0.0042" currency="USD" [fractionDigits]="4"></data>\n<data slAmount [value]="null" currency="USD">—</data>',
    }),
  },
  {
    id: 'composition',
    title: 'Composition and escape hatches',
    note: 'The provider states the currency and the unit once for an application; a sum that states its own still wins, and every native attribute reaches the data element.',
    snippet: defineSnippet({
      id: 'amount-angular-composition',
      language: 'ts',
      label: 'Composition and escape hatches',
      source: "providers: [provideAmountDefaults({ currency: 'BRL', unit: 'minor' })];",
    }),
  },
  {
    id: 'accessibility',
    title: 'What a reader hears',
    note: 'The data element carries the number in its value attribute; a compact figure hides its parts and reads the whole value, and the reserved zeros are never read.',
    snippet: defineSnippet({
      id: 'amount-angular-accessibility',
      language: 'angular',
      label: 'What a reader hears',
      source: '<data slAmount [value]="1234567.89" currency="USD" notation="compact"></data>',
    }),
  },
];

export const ANGULAR_AMOUNT_DOCS = {
  amount: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'value',
        'number | null',
        '—',
        'slAmount',
        'The sum, in unit. null draws the placeholder (projected content).',
      ],
      [
        'currency',
        'string',
        '—',
        'slAmount',
        'An ISO 4217 code: BRL, USD, JPY. Defaults to the provider’s; a sum with neither throws.',
      ],
      [
        'unit',
        "'major' | 'minor'",
        'major',
        'slAmount',
        'minor reads value as an integer of the currency’s minor unit.',
      ],
      [
        'currencyDisplay',
        "'symbol' | 'narrowSymbol' | 'code' | 'name' | 'none'",
        'symbol',
        'slAmount',
        'How the currency is written; none leaves the number bare.',
      ],
      [
        'signDisplay',
        "'auto' | 'always' | 'exceptZero' | 'negative' | 'never'",
        'auto',
        'slAmount',
        'When the sign is drawn.',
      ],
      [
        'currencySign',
        "'standard' | 'accounting'",
        'standard',
        'slAmount',
        'accounting writes a negative in parentheses where the locale does.',
      ],
      [
        'notation',
        "'standard' | 'compact'",
        'standard',
        'slAmount',
        'compact rounds to the figure the locale abbreviates, and keeps the whole value for the ear and the tooltip.',
      ],
      [
        'compactDisplay',
        "'short' | 'long'",
        'short',
        'slAmount',
        'The compact suffix: M or million.',
      ],
      [
        'fractionDigits',
        'number',
        '—',
        'slAmount',
        'Overrides the currency’s minor units, for a unit price.',
      ],
      [
        'alignFraction',
        'number',
        '—',
        'slAmount',
        'The fraction digits of the column the sum stands in; a sum with fewer reserves the rest invisibly.',
      ],
      [
        'goodWhen',
        "'none' | 'up' | 'down'",
        'none',
        'slAmount',
        'Which way is good news. up tones a rise success and a fall danger; down the reverse.',
      ],
      [
        'emphasis',
        "'none' | 'integer'",
        'none',
        'slAmount',
        'integer draws the currency, separator, cents and suffix a step down.',
      ],
      [
        'size',
        "'inherit' | 'sm' | 'md' | 'lg' | 'xl'",
        'inherit',
        'slAmount',
        'inherit takes the type around the sum; the others are steps of the type scale.',
      ],
    ]),
    composition: apiRows([
      [
        'provideAmountDefaults',
        '(defaults: Partial<AmountDefaults>) => Provider',
        '—',
        'Provider',
        'Sets the currency, unit and every axis once; an explicit input still wins, and a nested provider overrides only what it names.',
      ],
      [
        'data[slAmount]',
        'selector',
        '—',
        'slAmount',
        'The component is written on the page’s own data element.',
      ],
      ['content', 'projected', '—', 'slAmount', 'Drawn as the placeholder when value is null.'],
      [
        'title',
        'attribute',
        '—',
        'slAmount',
        'A static title the page writes wins over the whole value a compact figure shows as its tooltip.',
      ],
    ]),
    accessibility: [
      'The root is the HTML data element, whose value attribute carries the number in major units for a script or a crawler; it has no role, and it is not named.',
      'A sum is text and not a control: nothing in it is focusable and nothing answers hover.',
      'A compact figure hides its own parts from assistive technology and exposes the whole value instead, so $4.8M is read as $4,831,220.40; the same value is the tooltip.',
      'The reserved zeros of alignFraction are invisible and hidden from assistive technology, so a reader hears the sum the eye reads.',
      'Tone is never the only signal: the sign is drawn in every tone, so a debit reads as one in forced colors and to a reader who does not see color.',
      'The sum is isolated for bidirectional text, so in a right-to-left sentence its sign and currency never drift to the far end of the run.',
    ],
    snippets: [
      defineSnippet({
        id: 'amount-angular-anatomy',
        language: 'angular',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<data\n  data-ui="amount"\n  data-part="root"\n  value="-1480.5"\n  data-size="inherit"\n  data-emphasis="none"\n  data-sign="negative"\n  data-tone="neutral"\n  ><span data-part="sign">−</span><span data-part="currency">$</span\n  ><span data-part="integer">1,480</span><span data-part="decimal">.</span\n  ><span data-part="fraction">50</span></data\n>',
      }),
      defineSnippet({
        id: 'amount-theming',
        language: 'css',
        label: 'Retuning Amount for an application',
        source:
          "[data-ui='amount'] {\n  --slotted-amount-secondary-font-size: 0.7em;\n  --slotted-amount-display-font-weight: var(--slotted-font-weight-medium);\n}",
      }),
    ],
  },
} as const;
