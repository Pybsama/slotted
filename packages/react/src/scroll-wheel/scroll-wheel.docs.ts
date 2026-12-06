import scrollWheelTokens from '@slotted/styles/scroll-wheel/tokens.json';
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

const SCROLL_WHEEL_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-scroll-wheel-centered-color': 'The ink of the option on the center line.',
  '--slotted-scroll-wheel-color': 'The ink of the separators, and of the wheel as a whole.',
  '--slotted-scroll-wheel-indicator-background': 'The band behind the center line.',
  '--slotted-scroll-wheel-indicator-radius': 'The corners of the band and of the focus ring.',
  '--slotted-scroll-wheel-item-size':
    'The height of one row. Absent, the control height of the size.',
  '--slotted-scroll-wheel-option-color': 'The ink of the options away from the center line.',
  '--slotted-scroll-wheel-rows': 'How many rows stand in view. Odd; the rows prop writes it.',
};

export const REACT_SCROLL_WHEEL_TOKENS = (scrollWheelTokens as readonly string[]).map((name) => ({
  name,
  purpose: SCROLL_WHEEL_TOKEN_PURPOSES[name] ?? 'A theme decision ScrollWheel reads.',
}));

const imports: ReferenceImport = {
  source:
    "import { ScrollWheel, ScrollWheelColumn, ScrollWheelSeparator } from '@slotted/react/scroll-wheel';",
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'div',
    required: true,
    purpose:
      'The group of columns, role group. It carries data-ui="scroll-wheel", data-size and data-perspective.',
  },
  {
    part: 'indicator',
    element: 'div',
    required: true,
    purpose: 'The band of the center line, drawn behind every column and separator.',
  },
  {
    part: 'column',
    element: 'div',
    required: true,
    purpose:
      'One spinbutton and its scroll container. It snaps each option to the center line and carries data-loop.',
  },
  {
    part: 'option',
    element: 'div',
    required: true,
    purpose:
      'One row, hidden from assistive technology. data-centered marks the row on the center line; data-disabled a skipped one.',
  },
  {
    part: 'separator',
    element: 'span',
    required: false,
    purpose:
      'A mark between two columns, such as the colon of a time. Hidden from assistive technology.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'A time wheel driven by the controls below the canvas: size, rows, perspective and disabled.',
    snippet: defineSnippet({
      id: 'scroll-wheel-react-playground',
      language: 'tsx',
      label: 'Playground',
      source:
        '<ScrollWheel aria-label="Departure time">\n  <ScrollWheelColumn aria-label="Hour" options={HOURS} />\n</ScrollWheel>;',
    }),
  },
  {
    id: 'time-24',
    title: 'A 24-hour time',
    note: 'Hours and looping minutes, one band across both. The value commits when the scroll settles.',
    snippet: defineSnippet({
      id: 'scroll-wheel-react-time-24',
      language: 'tsx',
      label: 'A 24-hour time',
      source:
        '<ScrollWheel aria-label="Departure time">\n  <ScrollWheelColumn aria-label="Hour" options={HOURS} value={hour} onValueChange={setHour} />\n  <ScrollWheelSeparator>:</ScrollWheelSeparator>\n  <ScrollWheelColumn\n    aria-label="Minute"\n    loop\n    options={MINUTES}\n    value={minute}\n    onValueChange={setMinute}\n  />\n</ScrollWheel>;',
    }),
  },
  {
    id: 'time-12',
    title: 'A 12-hour time with a period',
    note: 'Three columns of different widths; the period column does not loop.',
    snippet: defineSnippet({
      id: 'scroll-wheel-react-time-12',
      language: 'tsx',
      label: 'A 12-hour time with a period',
      source:
        '<ScrollWheel aria-label="Pickup time">\n  <ScrollWheelColumn aria-label="Hour" loop options={HOURS} />\n  <ScrollWheelSeparator>:</ScrollWheelSeparator>\n  <ScrollWheelColumn aria-label="Minute" loop options={MINUTES} />\n  <ScrollWheelColumn aria-label="Period" options={PERIODS} />\n</ScrollWheel>;',
    }),
  },
  {
    id: 'date',
    title: 'A date as month, day and year',
    note: 'Days the month does not have stay drawn, struck through and skipped.',
    snippet: defineSnippet({
      id: 'scroll-wheel-react-date',
      language: 'tsx',
      label: 'A date as month, day and year',
      source:
        '<ScrollWheel aria-label="Invoice date">\n  <ScrollWheelColumn aria-label="Month" loop options={MONTHS} />\n  <ScrollWheelColumn aria-label="Day" loop options={daysOf(month, year)} />\n  <ScrollWheelColumn aria-label="Year" options={YEARS} />\n</ScrollWheel>;',
    }),
  },
  {
    id: 'disabled-options',
    title: 'Options that are taken',
    note: 'A booked slot is drawn and skipped by a key, a press and a scroll that settles on it.',
    snippet: defineSnippet({
      id: 'scroll-wheel-react-disabled-options',
      language: 'tsx',
      label: 'Options that are taken',
      source:
        "const SLOTS = [\n  { value: '09:00', label: '09:00' },\n  { value: '09:30', label: '09:30', disabled: true },\n];",
    }),
  },
  {
    id: 'perspective',
    title: 'A drum',
    note: 'perspective turns each row by its distance from the center line while the column moves.',
    snippet: defineSnippet({
      id: 'scroll-wheel-react-perspective',
      language: 'tsx',
      label: 'A drum',
      source: '<ScrollWheel aria-label="Alarm" perspective size="lg">\n  …\n</ScrollWheel>;',
    }),
  },
  {
    id: 'sizes',
    title: 'Sizes',
    note: 'A row is the control height of its size, and the height of a finger target on a touch screen.',
    snippet: defineSnippet({
      id: 'scroll-wheel-react-sizes',
      language: 'tsx',
      label: 'Sizes',
      source: '<ScrollWheel size="sm">…</ScrollWheel>;',
    }),
  },
  {
    id: 'in-a-sheet',
    title: 'In a bottom sheet',
    note: 'The wheel scrolls inside the sheet without dragging it; the sheet applies the draft.',
    snippet: defineSnippet({
      id: 'scroll-wheel-react-in-a-sheet',
      language: 'tsx',
      label: 'In a bottom sheet',
      source:
        '<DrawerPanel>\n  <ScrollWheel aria-label="Reminder time" size="lg">\n    …\n  </ScrollWheel>\n</DrawerPanel>;',
    }),
  },
  {
    id: 'reduced-motion',
    title: 'Reduced motion',
    note: 'Under prefers-reduced-motion a key or a press moves the column at once; a scroll keeps the system’s own motion.',
    snippet: defineSnippet({
      id: 'scroll-wheel-react-reduced-motion',
      language: 'tsx',
      label: 'Reduced motion',
      source: '<ScrollWheel aria-label="Departure time">…</ScrollWheel>;',
    }),
  },
  {
    id: 'keyboard',
    title: 'The keyboard',
    note: 'Arrows step one option, PageUp and PageDown five, Home and End to the ends; typing 1 then 4 reaches 14.',
    snippet: defineSnippet({
      id: 'scroll-wheel-react-keyboard',
      language: 'tsx',
      label: 'The keyboard',
      source: '<ScrollWheelColumn aria-label="Minute" loop options={MINUTES} pageStep={5} />;',
    }),
  },
];

export const REACT_SCROLL_WHEEL_DOCS = {
  scrollWheel: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      ['size', "'sm' | 'md' | 'lg'", 'md', 'ScrollWheel', 'The type step and the row height.'],
      [
        'rows',
        'number',
        '5',
        'ScrollWheel',
        'How many rows stand in view, the center one included. Odd.',
      ],
      [
        'perspective',
        'boolean',
        'false',
        'ScrollWheel',
        'Turns each row by its distance from the center line, as on a drum.',
      ],
      [
        'disabled',
        'boolean',
        'false',
        'ScrollWheel, ScrollWheelColumn',
        'Disables the wheel or one column.',
      ],
      [
        'options',
        'readonly ScrollWheelOption[]',
        '—',
        'ScrollWheelColumn',
        'The options of the column: value, label and disabled.',
      ],
      ['value', 'string', '—', 'ScrollWheelColumn', 'The held option, owned by the consumer.'],
      [
        'defaultValue',
        'string',
        'first enabled option',
        'ScrollWheelColumn',
        'The option an uncontrolled column starts on.',
      ],
      [
        'onValueChange',
        '(value, request) => void',
        '—',
        'ScrollWheelColumn',
        'Called when a scroll settles on another option, or a key or a press reaches one.',
      ],
      ['loop', 'boolean', 'false', 'ScrollWheelColumn', 'Wraps from the last option to the first.'],
      [
        'pageStep',
        'number',
        '5',
        'ScrollWheelColumn',
        'How many options PageUp and PageDown move.',
      ],
      [
        'name',
        'string',
        '—',
        'ScrollWheelColumn',
        'Posts the value under this name with the form.',
      ],
    ]),
    composition: apiRows([
      [
        'ScrollWheelSeparator',
        'ComponentPropsWithRef<"span">',
        '—',
        'ScrollWheel',
        'A mark between two columns, on the center line.',
      ],
      ['ref', 'Ref<HTMLDivElement>', '—', 'ScrollWheel, ScrollWheelColumn', 'Reaches the element.'],
    ]),
    accessibility: [
      'Each column is a spinbutton. aria-valuetext names the held option in words, and aria-valuenow its place among the options.',
      'The rows are hidden from assistive technology: a reader hears the column, not three hundred rows of a looping one.',
      'ArrowUp and ArrowDown step one option; PageUp and PageDown move pageStep; Home and End reach the first and last enabled option.',
      'Printable characters typed within 800 ms reach the first enabled option whose label starts with them, a leading zero not counted.',
      'A disabled option is skipped by every key; a disabled column leaves the tab order and carries aria-disabled.',
      'Focus is drawn on the centered row, where the edge mask is opaque.',
      'Under prefers-reduced-motion a key or a press moves the column without a smooth scroll.',
    ],
    snippets: [
      defineSnippet({
        id: 'scroll-wheel-react-anatomy',
        language: 'tsx',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<div data-ui="scroll-wheel" data-part="root" role="group" data-size="md">\n  <div data-part="indicator" aria-hidden="true" />\n  <div data-part="column" role="spinbutton" aria-valuetext="09">\n    <div data-part="option" data-centered>\n      09\n    </div>\n  </div>\n  <span data-part="separator" aria-hidden="true">\n    :\n  </span>\n</div>;',
      }),
      defineSnippet({
        id: 'scroll-wheel-theming',
        language: 'css',
        label: 'Retuning ScrollWheel for an application',
        source:
          "[data-ui='scroll-wheel'] {\n  --slotted-scroll-wheel-rows: 7;\n  --slotted-scroll-wheel-indicator-background: var(--slotted-tone-accent-subtle);\n}",
      }),
    ],
  },
} as const;
