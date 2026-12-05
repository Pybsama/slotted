import trackerTokens from '@slotted/styles/tracker/tokens.json';
import { defineSnippet } from '@slotted/storybook-workbench';
import type {
  AnatomyRow,
  ApiRow,
  EventRow,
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

const TRACKER_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-tracker-success': 'The fill of a period with no issues. Absent, the success tone.',
  '--slotted-tracker-warning': 'The fill of a degraded period. Absent, the warning tone.',
  '--slotted-tracker-danger': 'The fill of a failed period. Absent, the danger tone.',
  '--slotted-tracker-info': 'The fill of a maintenance period. Absent, the accent tone.',
  '--slotted-tracker-unknown':
    'The fill of a period with no reading. Absent, the secondary surface.',
  '--slotted-tracker-gap': 'The gap between two blocks.',
  '--slotted-tracker-radius': 'The rounding of each block.',
  '--slotted-tracker-cell-min': 'The narrowest a block may be before blocks are grouped.',
  '--slotted-tracker-cell-block-size': 'The height of a block at size md.',
  '--slotted-tracker-cell-block-size-sm': 'The height of a block at size sm.',
  '--slotted-tracker-cell-block-size-lg': 'The height of a block at size lg.',
  '--slotted-tracker-dimmed-opacity': 'The opacity of the other blocks while one is pointed at.',
  '--slotted-tracker-region-gap': 'The space between the header, the bar and the legend.',
  '--slotted-tracker-color': 'The color of the label.',
  '--slotted-tracker-color-muted': 'The color of the summary and the legend.',
};

export const ANGULAR_TRACKER_TOKENS = (trackerTokens as readonly string[]).map((name) => ({
  name,
  purpose: TRACKER_TOKEN_PURPOSES[name] ?? 'Theme-owned Tracker decision',
}));

const imports: ReferenceImport = {
  source:
    "import { SlTracker, SlTrackerBar, SlTrackerHeader, SlTrackerLabel, SlTrackerLegend, SlTrackerSummary } from '@slotted/angular/tracker';",
  selector: 'div[slTracker]',
  exportAs: 'slTracker',
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'div',
    required: true,
    purpose: 'The tracker. It carries data-ui="tracker" and data-size.',
  },
  {
    part: 'header',
    element: 'div',
    required: false,
    purpose: 'The line above the bar: the label at the start, the summary at the end.',
  },
  {
    part: 'label',
    element: 'span',
    required: false,
    purpose: 'What the bar tracks. It names the grid.',
  },
  {
    part: 'summary',
    element: 'span',
    required: false,
    purpose: 'The figure that sums the period up. It describes the grid.',
  },
  {
    part: 'bar',
    element: 'div',
    required: true,
    purpose:
      'The grid. It carries data-grouped when a block stands for several items, and data-activatable when blocks answer a press.',
  },
  {
    part: 'row',
    element: 'div',
    required: true,
    purpose: 'The one row of the grid, laid out so every block takes an equal share of the width.',
  },
  {
    part: 'cell',
    element: 'div',
    required: true,
    purpose: 'One block, named by its tooltip. It carries data-status.',
  },
  {
    part: 'legend',
    element: 'div',
    required: false,
    purpose: 'Where the period starts and ends, under the two ends of the bar.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'Ninety days of one service, driven by the controls below the canvas. Point at a block to read its day.',
    snippet: defineSnippet({
      id: 'tracker-angular-playground',
      language: 'angular',
      label: 'Playground',
      source:
        '<div slTracker [items]="days">\n  <div slTrackerHeader>\n    <span slTrackerLabel>Orders API</span>\n    <span slTrackerSummary>99.8% uptime</span>\n  </div>\n  <div slTrackerBar></div>\n  <div slTrackerLegend start="90 days ago" end="Today"></div>\n</div>',
    }),
  },
  {
    id: 'uptime',
    title: 'Ninety days of uptime',
    note: 'One block per day fills the width. The summary is the application’s figure; trackerShare computes the share of good periods for it.',
    snippet: defineSnippet({
      id: 'tracker-angular-uptime',
      language: 'angular',
      label: 'Ninety days of uptime',
      source:
        '<div slTracker [items]="days">\n  <div slTrackerHeader>\n    <span slTrackerLabel>Orders API</span>\n    <span slTrackerSummary>99.8% uptime</span>\n  </div>\n  <div slTrackerBar></div>\n  <div slTrackerLegend start="90 days ago" end="Today"></div>\n</div>',
    }),
  },
  {
    id: 'narrow',
    title: 'A narrow card',
    note: 'When the row has no room for one block per day, each block stands for consecutive days and takes the worst status among them, so an incident is never averaged away.',
    snippet: defineSnippet({
      id: 'tracker-angular-narrow',
      language: 'angular',
      label: 'A narrow card',
      source:
        '<div slTracker [items]="days" style="max-inline-size: 240px">\n  <div slTrackerHeader>\n    <span slTrackerLabel>Orders API</span>\n    <span slTrackerSummary>99.8% uptime</span>\n  </div>\n  <div slTrackerBar></div>\n  <div slTrackerLegend start="90 days ago" end="Today"></div>\n</div>',
    }),
  },
  {
    id: 'missing',
    title: 'Periods with no reading',
    note: 'A period with status unknown is an empty slot with a hairline, so a gap in monitoring never reads as a quiet day, and trackerShare leaves it out of the share.',
    snippet: defineSnippet({
      id: 'tracker-angular-missing',
      language: 'angular',
      label: 'Periods with no reading',
      source:
        '<div slTracker [items]="days">\n  <div slTrackerHeader>\n    <span slTrackerLabel>Inventory sync</span>\n    <span slTrackerSummary>94.7% uptime</span>\n  </div>\n  <div slTrackerBar></div>\n  <div slTrackerLegend start="90 days ago" end="Today"></div>\n</div>',
    }),
  },
  {
    id: 'builds',
    title: 'Builds instead of days',
    note: 'A period is whatever the items are: here the last forty builds of a branch, each named by its number and its result.',
    snippet: defineSnippet({
      id: 'tracker-angular-builds',
      language: 'angular',
      label: 'Builds instead of days',
      source:
        '<div slTracker [items]="builds">\n  <div slTrackerHeader>\n    <span slTrackerLabel>storefront · main</span>\n    <span slTrackerSummary>36 of 40 passed</span>\n  </div>\n  <div slTrackerBar></div>\n</div>',
    }),
  },
  {
    id: 'sizes',
    title: 'Sizes',
    note: 'sm sits in a table row, md in a card and lg on a status page; only the height of the blocks changes.',
    snippet: defineSnippet({
      id: 'tracker-angular-sizes',
      language: 'angular',
      label: 'Sizes',
      source:
        '<div slTracker [items]="days" size="sm">\n  <div slTrackerHeader>\n    <span slTrackerLabel>Orders API</span>\n  </div>\n  <div slTrackerBar></div>\n</div>',
    }),
  },
  {
    id: 'activate',
    title: 'Opening a period',
    note: 'onActivate receives the items of the block pressed, or of the block Enter or Space was pressed on, so the application opens their detail.',
    snippet: defineSnippet({
      id: 'tracker-angular-activate',
      language: 'angular',
      label: 'Opening a period',
      source:
        '<div slTracker [items]="days" activatable (activate)="selected.set($event)">\n  <div slTrackerHeader>\n    <span slTrackerLabel>Payments</span>\n  </div>\n  <div slTrackerBar></div>\n</div>',
    }),
  },
  {
    id: 'locale',
    title: 'The locale names the blocks',
    note: 'The status words come from the catalog of the locale in force; the labels and the summary are the application’s.',
    snippet: defineSnippet({
      id: 'tracker-angular-locale',
      language: 'ts',
      label: 'The locale names the blocks',
      source: "providers: [provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } })];",
    }),
  },
  {
    id: 'composition',
    title: 'Composition and escape hatches',
    note: 'The defaults provider states the size once; a tracker that states its own still wins, and every native attribute reaches the root.',
    snippet: defineSnippet({
      id: 'tracker-angular-composition',
      language: 'ts',
      label: 'Composition and escape hatches',
      source: "providers: [provideTrackerDefaults({ size: 'sm' })];",
    }),
  },
  {
    id: 'accessibility',
    title: 'What a reader hears',
    note: 'The bar is a grid of one row named by the label and described by the summary; each block is a cell named by its period and its status, reached with the arrows from one tab stop.',
    snippet: defineSnippet({
      id: 'tracker-angular-accessibility',
      language: 'angular',
      label: 'What a reader hears',
      source:
        '<div slTracker [items]="days">\n  <div slTrackerHeader>\n    <span slTrackerLabel>Orders API</span>\n    <span slTrackerSummary>99.8% uptime</span>\n  </div>\n  <div slTrackerBar></div>\n  <div slTrackerLegend start="90 days ago" end="Today"></div>\n</div>',
    }),
  },
];

export const ANGULAR_TRACKER_DOCS = {
  tracker: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'items',
        'readonly TrackerItem[]',
        '—',
        'slTracker',
        'One item per period, oldest first: key, status, label and an optional detail.',
      ],
      ['size', "'sm' | 'md' | 'lg'", 'md', 'slTracker', 'The height of the blocks.'],
      [
        'messages',
        'PartialMessages<TrackerMessages>',
        '—',
        'slTracker',
        'Words laid over the catalog of the locale in force.',
      ],
      [
        'activatable',
        'boolean',
        'false',
        'slTracker',
        'Whether a block answers a press, Enter and Space with activate. Stated rather than inferred: Angular cannot see whether an output was subscribed.',
      ],
    ]),
    events: [
      {
        name: 'activate',
        payload: 'readonly TrackerItem[]',
        when: 'When an activatable block is pressed, or Enter or Space is pressed on it, with the items the block stands for.',
      },
    ] satisfies EventRow[],
    composition: apiRows([
      ['[slTrackerHeader]', 'directive', '—', 'Part', 'The line above the bar.'],
      ['[slTrackerLabel]', 'directive', '—', 'Part', 'Names the grid.'],
      ['[slTrackerSummary]', 'directive', '—', 'Part', 'Describes the grid.'],
      [
        'div[slTrackerBar]',
        'component',
        '—',
        'Part',
        'Draws the blocks, grouping them when the row is too narrow.',
      ],
      [
        '[slTrackerLegend]',
        '{ start, end }',
        '—',
        'Part',
        'Writes where the period starts and ends.',
      ],
      [
        'provideTrackerDefaults',
        '(defaults: Partial<TrackerDefaults>) => Provider',
        '—',
        'Provider',
        'Sets the size once; an explicit input still wins.',
      ],
      [
        'trackerShare',
        '(items, good?) => number | null',
        '—',
        'Function',
        'The share of good periods among those with a reading, for the summary.',
      ],
    ]),
    accessibility: [
      'The bar is a grid with one row; the label names it and the summary describes it.',
      'Each block is a grid cell named "label: status", or "label: detail" when the item has one; a block that stands for several items is named by the first and last labels and the worst status.',
      'The tooltip carries that name, so a pointer and a screen reader meet the same words.',
      'The grid holds one tab stop; Left and Right move between blocks, Home and End go to the first and the last.',
      'An activatable block answers Enter and Space as it answers a press.',
      'Status is never carried by color alone: the name states it, and forced colors give each status a system color of its own.',
    ],
    snippets: [
      defineSnippet({
        id: 'tracker-angular-anatomy',
        language: 'angular',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<div data-ui="tracker" data-part="root" data-size="md">\n  <div data-part="header">\n    <span data-part="label" id="t-label">Orders API</span>\n    <span data-part="summary" id="t-summary">99.8% uptime</span>\n  </div>\n  <div data-part="bar" role="grid" aria-labelledby="t-label" aria-describedby="t-summary">\n    <div data-part="row" role="row">\n      <div data-part="cell" role="gridcell" data-status="success" tabindex="0"></div>\n    </div>\n  </div>\n  <div data-part="legend">\n    <span>90 days ago</span>\n    <span>Today</span>\n  </div>\n</div>',
      }),
      defineSnippet({
        id: 'tracker-theming',
        language: 'css',
        label: 'Retuning Tracker for an application',
        source:
          "[data-ui='tracker'] {\n  --slotted-tracker-gap: 3px;\n  --slotted-tracker-radius: 1px;\n  --slotted-tracker-success: oklch(0.72 0.12 160);\n}",
      }),
    ],
  },
} as const;
