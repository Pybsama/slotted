import sensitiveTokens from '@slotted/styles/sensitive/tokens.json';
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

const SENSITIVE_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-sensitive-ink': 'The base ink of every cell. Absent, the text color at 20%.',
  '--slotted-sensitive-spot': 'The ink added to a deepened cell. Absent, the text color at 8%.',
  '--slotted-sensitive-spot-hover':
    'The ink added to a deepened cell while the mask is pointed at.',
  '--slotted-sensitive-offset':
    'The column the mosaic starts at, set from the label by the component.',
  '--slotted-sensitive-radius': 'The rounding of the mosaic’s outer corners.',
  '--slotted-sensitive-ring-offset': 'The gap between the mosaic and the focus ring.',
};

export const REACT_SENSITIVE_TOKENS = (sensitiveTokens as readonly string[]).map((name) => ({
  name,
  purpose: SENSITIVE_TOKEN_PURPOSES[name] ?? 'Theme-owned Sensitive decision',
}));

const imports: ReferenceImport = {
  source:
    "import { Sensitive, SensitiveDefaultsProvider, SensitivePrivacyProvider } from '@slotted/react/sensitive';",
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'span',
    required: true,
    purpose:
      'The value and its mask. It carries data-ui="sensitive", data-reveal and, while shown, data-revealed.',
  },
  {
    part: 'value',
    element: 'span',
    required: true,
    purpose: 'The value. It keeps its box while hidden, and is neither painted, selected nor read.',
  },
  {
    part: 'mask',
    element: 'button',
    required: true,
    purpose:
      'The mosaic over the value, and the toggle that reveals it; a span hidden from assistive technology under reveal="none".',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'One value under its mosaic, driven by the controls below the canvas. Press the mosaic to reveal the value in place.',
    snippet: defineSnippet({
      id: 'sensitive-react-playground',
      language: 'tsx',
      label: 'Playground',
      source: '<Sensitive label="balance">$48,213.07</Sensitive>;',
    }),
  },
  {
    id: 'balance',
    title: 'A balance on a card',
    note: 'The mosaic takes the size of the figure it covers, so the card keeps its height and the figure its place when revealed.',
    snippet: defineSnippet({
      id: 'sensitive-react-balance',
      language: 'tsx',
      label: 'A balance on a card',
      source:
        '<Sensitive label="available balance">\n  <Amount value={48213.07} currency="USD" />\n</Sensitive>;',
    }),
  },
  {
    id: 'partial',
    title: 'Covering part of a value',
    note: 'Only the part that identifies the record is covered: the last four digits of a card and the prefix of a key stay readable.',
    snippet: defineSnippet({
      id: 'sensitive-react-partial',
      language: 'tsx',
      label: 'Covering part of a value',
      source: '<Text>\n  <Sensitive label="card number">4242 4242 4242</Sensitive> 4242\n</Text>;',
    }),
  },
  {
    id: 'table',
    title: 'A column of values',
    note: 'Each value starts the mosaic at a column taken from its label, so the rows of a column do not repeat one pattern.',
    snippet: defineSnippet({
      id: 'sensitive-react-table',
      language: 'tsx',
      label: 'A column of values',
      source: '<Sensitive label={`IBAN of ${supplier.name}`}>{supplier.iban}</Sensitive>;',
    }),
  },
  {
    id: 'privacy',
    title: 'One switch for every value',
    note: 'The privacy provider holds the mode; a change of mode resets every value inside to it. Keeping the choice between visits is the application’s.',
    snippet: defineSnippet({
      id: 'sensitive-react-privacy',
      language: 'tsx',
      label: 'One switch for every value',
      source:
        '<SensitivePrivacyProvider hidden={hidden} onHiddenChange={setHidden}>\n  <Sensitive label="operating account balance">$48,213.07</Sensitive>\n</SensitivePrivacyProvider>;',
    }),
  },
  {
    id: 'hold',
    title: 'Shown while held',
    note: 'reveal="hold" reveals from the press to the release, by pointer or by Space and Enter; the pointer is captured, so a drift off the value does not end the press.',
    snippet: defineSnippet({
      id: 'sensitive-react-hold',
      language: 'tsx',
      label: 'Shown while held',
      source: '<Sensitive label="alarm code" reveal="hold">\n  4471-09\n</Sensitive>;',
    }),
  },
  {
    id: 'timeout',
    title: 'Hidden again after a while',
    note: 'hideAfter hides a revealed value again after the milliseconds it states, and reports the request with the reason timeout.',
    snippet: defineSnippet({
      id: 'sensitive-react-timeout',
      language: 'tsx',
      label: 'Hidden again after a while',
      source: '<Sensitive label="gate PIN" hideAfter={5_000}>\n  902114\n</Sensitive>;',
    }),
  },
  {
    id: 'locale',
    title: 'The locale names the mask',
    note: 'The name of the mask comes from the catalog of the locale in force: Show balance in English, Mostrar saldo in Portuguese.',
    snippet: defineSnippet({
      id: 'sensitive-react-locale',
      language: 'tsx',
      label: 'The locale names the mask',
      source:
        '<SlottedProvider locale="pt-BR" catalogs={{ \'pt-BR\': PT_BR }}>\n  <Sensitive label="saldo">R$ 1.480,50</Sensitive>\n</SlottedProvider>;',
    }),
  },
  {
    id: 'composition',
    title: 'Composition and escape hatches',
    note: 'The defaults provider states the reveal and hideAfter once; a value that states its own still wins, and every native attribute reaches the span.',
    snippet: defineSnippet({
      id: 'sensitive-react-composition',
      language: 'tsx',
      label: 'Composition and escape hatches',
      source:
        '<SensitiveDefaultsProvider hideAfter={10_000}>\n  <Sensitive label="recovery code" reveal="hold">\n    8F2K-QM4T-77ZD\n  </Sensitive>\n</SensitiveDefaultsProvider>;',
    }),
  },
  {
    id: 'accessibility',
    title: 'What a reader hears',
    note: 'The mask is a toggle button named for the value, pressed while it is shown; the hidden value is left out of the accessibility tree. Under reveal="none" nothing is announced.',
    snippet: defineSnippet({
      id: 'sensitive-react-accessibility',
      language: 'tsx',
      label: 'What a reader hears',
      source: '<Sensitive label="balance">$48,213.07</Sensitive>;',
    }),
  },
];

export const REACT_SENSITIVE_DOCS = {
  sensitive: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'label',
        'string',
        '—',
        'Sensitive',
        'What the value is, for the mask’s name: Show balance.',
      ],
      [
        'revealed',
        'boolean',
        '—',
        'Sensitive',
        'Whether the value is shown. Passing it makes the state controlled.',
      ],
      [
        'defaultRevealed',
        'boolean',
        'false',
        'Sensitive',
        'Whether the value starts shown. Absent, the privacy mode decides.',
      ],
      [
        'reveal',
        "'toggle' | 'hold' | 'none'",
        'toggle',
        'Sensitive',
        'toggle reveals on a press and hides on the next; hold reveals while held; none leaves it to the application.',
      ],
      [
        'hideAfter',
        'number | null',
        'null',
        'Sensitive',
        'Milliseconds after which a revealed value hides again; null never.',
      ],
      [
        'messages',
        'PartialMessages<SensitiveMessages>',
        '—',
        'Sensitive',
        'Words laid over the catalog of the locale in force.',
      ],
      [
        'onRevealedChange',
        '(revealed, request) => void',
        '—',
        'Sensitive',
        'Called with every request to show or hide, with its reason.',
      ],
      ['children', 'ReactNode', '—', 'Sensitive', 'The value.'],
      [
        'render',
        '(props) => ReactNode',
        '—',
        'Sensitive',
        'Renders a different element with the same props.',
      ],
      ['className', 'string', '—', 'Sensitive', 'Class names, forwarded untouched.'],
    ]),
    composition: apiRows([
      [
        'SensitiveDefaultsProvider',
        'Partial<SensitiveDefaults>',
        '—',
        'Provider',
        'Sets reveal and hideAfter once; an explicit prop still wins.',
      ],
      [
        'SensitivePrivacyProvider',
        '{ hidden, defaultHidden, onHiddenChange }',
        '—',
        'Provider',
        'Holds the privacy mode; a change of mode resets every value inside.',
      ],
      [
        'useSensitivePrivacy',
        '() => SensitivePrivacy',
        '—',
        'Hook',
        'Reads the mode and sets it, for a switch.',
      ],
      [
        'render',
        '(props) => ReactNode',
        '—',
        'Sensitive',
        'Substitutes the element; the props carry data-ui and both parts.',
      ],
    ]),
    accessibility: [
      'The mask is a native button named "Show" and the label, with aria-pressed saying whether the value is shown.',
      'While hidden, the value is laid out and not painted: it is hidden from assistive technology and left out of a selection and a copy.',
      'The value stays in the document while hidden; it guards against a reader’s neighbour, not against a reader of the source.',
      'reveal="hold" answers Space and Enter from the press to the release, as it answers the pointer.',
      'Under reveal="none" the mosaic is hidden from assistive technology; the application provides the control and its name.',
    ],
    snippets: [
      defineSnippet({
        id: 'sensitive-react-anatomy',
        language: 'tsx',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<span\n  data-ui="sensitive"\n  data-part="root"\n  data-reveal="toggle"\n  style="--slotted-sensitive-offset: 3"\n>\n  <span data-part="value" aria-hidden="true">\n    $48,213.07\n  </span>\n  <button type="button" data-part="mask" aria-label="Show balance" aria-pressed="false"></button>\n</span>;',
      }),
      defineSnippet({
        id: 'sensitive-theming',
        language: 'css',
        label: 'Retuning Sensitive for an application',
        source:
          "[data-ui='sensitive'] {\n  --slotted-sensitive-ink: color-mix(in oklab, currentcolor 28%, transparent);\n  --slotted-sensitive-radius: 0.1em;\n}",
      }),
    ],
  },
} as const;
