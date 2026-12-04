import relativeTimeTokens from '@slotted/styles/relative-time/tokens.json';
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

const RELATIVE_TIME_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-relative-time-color':
    'The ink of the words. Absent, the color of the text around them.',
};

export const REACT_RELATIVE_TIME_TOKENS = (relativeTimeTokens as readonly string[]).map((name) => ({
  name,
  purpose: RELATIVE_TIME_TOKEN_PURPOSES[name] ?? 'Theme-owned RelativeTime decision',
}));

const imports: ReferenceImport = {
  source:
    "import { RelativeTime, RelativeTimeDefaultsProvider } from '@slotted/react/relative-time';",
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'time',
    required: true,
    purpose:
      'The instant. Its datetime attribute holds the instant in ISO 8601 and its title the full date; it carries data-ui="relative-time", data-format, data-numeric and data-absolute when the date itself is written.',
  },
  {
    part: 'full',
    element: 'span',
    required: false,
    purpose:
      'The weekday, date, time and zone, clipped from view and read after the words. Absent when the value names no instant.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'One instant with every axis on it, driven by the controls below the canvas. Change the format and watch the same distance grow shorter.',
    snippet: defineSnippet({
      id: 'relative-time-react-playground',
      language: 'tsx',
      label: 'Playground',
      source: '<RelativeTime value={paidAt} />;',
    }),
  },
  {
    id: 'feed',
    title: 'An activity feed',
    note: 'From seconds to years: the distance while it is recent, then the date itself once it is more than a week old.',
    snippet: defineSnippet({
      id: 'relative-time-react-feed',
      language: 'tsx',
      label: 'An activity feed',
      source: '<RelativeTime value={event.at} />;',
    }),
  },
  {
    id: 'future',
    title: 'The future',
    note: 'An instant ahead reads "in 2 hours" and "tomorrow"; it counts down to now and then reads as the past without any input changing.',
    snippet: defineSnippet({
      id: 'relative-time-react-future',
      language: 'tsx',
      label: 'The future',
      source: '<RelativeTime value={arrival.eta} />;',
    }),
  },
  {
    id: 'formats',
    title: 'How long the words are',
    note: 'format sets the length of the words: long writes "3 hours ago", short "3 hr. ago", narrow "3h ago", for a column with no room.',
    snippet: defineSnippet({
      id: 'relative-time-react-formats',
      language: 'tsx',
      label: 'How long the words are',
      source: '<RelativeTime value={syncedAt} format="short" />;',
    }),
  },
  {
    id: 'threshold',
    title: 'When the date itself is written',
    note: 'absoluteAfter is the number of days after which the date replaces the distance; null keeps the distance at any age.',
    snippet: defineSnippet({
      id: 'relative-time-react-threshold',
      language: 'tsx',
      label: 'When the date itself is written',
      source:
        '<RelativeTime value={receivedAt} absoluteAfter={1} />;\n<RelativeTime value={receivedAt} absoluteAfter={null} />;',
    }),
  },
  {
    id: 'table',
    title: 'In a table cell',
    note: 'The words never wrap, so a narrow Updated column keeps one line per row; short format saves the room.',
    snippet: defineSnippet({
      id: 'relative-time-react-table',
      language: 'tsx',
      label: 'In a table cell',
      source:
        '<TableCell align="end">\n  <RelativeTime value={order.updatedAt} format="short" />\n</TableCell>;',
    }),
  },
  {
    id: 'locale',
    title: 'The locale writes the words',
    note: 'The words, the digits and the words for yesterday and tomorrow come from the locale in force; Arabic keeps its own order inside a left-to-right row.',
    snippet: defineSnippet({
      id: 'relative-time-react-locale',
      language: 'tsx',
      label: 'The locale writes the words',
      source:
        '<SlottedProvider locale="pt-BR">\n  <RelativeTime value={createdAt} />\n</SlottedProvider>;',
    }),
  },
  {
    id: 'live',
    title: 'Kept current',
    note: 'The words change at the instant they stop being true, from one clock the whole page shares; a hidden tab holds no timer and catches up when shown.',
    snippet: defineSnippet({
      id: 'relative-time-react-live',
      language: 'tsx',
      label: 'Kept current',
      source: '<RelativeTime value={syncedAt} numeric="always" />;',
    }),
  },
  {
    id: 'server',
    title: 'A clock stated by the server',
    note: 'now is the clock of the first paint: a server states it so the browser draws the same words, and live={false} keeps them there.',
    snippet: defineSnippet({
      id: 'relative-time-react-server',
      language: 'tsx',
      label: 'A clock stated by the server',
      source: '<RelativeTime value={closedAt} now={generatedAt} live={false} />;',
    }),
  },
  {
    id: 'content',
    title: 'Content the application chose',
    note: 'A renewal more than a year ahead with no threshold, numeric="always" for "1 day ago" in place of "yesterday", and the placeholder for a missing instant.',
    snippet: defineSnippet({
      id: 'relative-time-react-content',
      language: 'tsx',
      label: 'Content the application chose',
      source:
        '<RelativeTime value={renewsAt} absoluteAfter={null} />;\n<RelativeTime value="" placeholder="—" />;',
    }),
  },
  {
    id: 'composition',
    title: 'Composition and escape hatches',
    note: 'The provider states the format and the threshold once; an instant that states its own still wins, and every native attribute reaches the time element.',
    snippet: defineSnippet({
      id: 'relative-time-react-composition',
      language: 'tsx',
      label: 'Composition and escape hatches',
      source:
        '<RelativeTimeDefaultsProvider format="short" absoluteAfter={null}>\n  <RelativeTime value={approvedAt} />\n</RelativeTimeDefaultsProvider>;',
    }),
  },
  {
    id: 'accessibility',
    title: 'What a reader hears',
    note: 'The words are read, then the weekday, date, time and zone; nothing is announced as the words change, because an announcement every minute is noise.',
    snippet: defineSnippet({
      id: 'relative-time-react-accessibility',
      language: 'tsx',
      label: 'What a reader hears',
      source: '<RelativeTime value={paidAt} />;',
    }),
  },
];

export const REACT_RELATIVE_TIME_DOCS = {
  relativeTime: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'value',
        'Date | number | string',
        '—',
        'RelativeTime',
        'The instant: a Date, milliseconds since the epoch, or an ISO 8601 text.',
      ],
      [
        'now',
        'number',
        '—',
        'RelativeTime',
        'The clock of the first paint, in milliseconds since the epoch. Without it the first paint is the date itself.',
      ],
      [
        'format',
        "'long' | 'short' | 'narrow'",
        'long',
        'RelativeTime',
        'How long the words are: "3 hours ago", "3 hr. ago", "3h ago".',
      ],
      [
        'numeric',
        "'auto' | 'always'",
        'auto',
        'RelativeTime',
        'auto writes "yesterday" and "now" where the locale has a word; always writes the number.',
      ],
      [
        'absoluteAfter',
        'number | null',
        '7',
        'RelativeTime',
        'Days after which the date itself is written; null never writes it.',
      ],
      [
        'live',
        'boolean',
        'true',
        'RelativeTime',
        'Keeps the words current; false draws them once.',
      ],
      [
        'timeZone',
        'string',
        '—',
        'RelativeTime',
        'The zone the date and the time are written in; the runtime’s when absent.',
      ],
      ['placeholder', 'ReactNode', '—', 'RelativeTime', 'Drawn when value names no instant.'],
      [
        'render',
        '(props) => ReactNode',
        '—',
        'RelativeTime',
        'Renders a different element with the same props.',
      ],
      ['className', 'string', '—', 'RelativeTime', 'Class names, forwarded untouched.'],
    ]),
    composition: apiRows([
      [
        'RelativeTimeDefaultsProvider',
        'Partial<RelativeTimeDefaults>',
        '—',
        'Provider',
        'Sets the format, the threshold, live and the zone once; an explicit prop still wins.',
      ],
      [
        'render',
        '(props) => ReactNode',
        '—',
        'RelativeTime',
        'Substitutes the element; the props carry data-ui, datetime and the words.',
      ],
      ['ref', 'Ref<HTMLTimeElement>', '—', 'RelativeTime', 'Reaches the time element.'],
      ['title', 'string', '—', 'RelativeTime', 'A title the page writes wins over the full date.'],
    ]),
    accessibility: [
      'The root is the HTML time element, whose datetime attribute carries the instant for a machine; the words are for a reader.',
      'A reader hears the words and then the full date, so "3 hours ago" is followed by the afternoon it means; the same full date is the tooltip.',
      'Nothing is announced as the words change: there is no live region, because a change of words every minute would interrupt whatever the reader is doing.',
      'The words never wrap and are isolated for bidirectional text, so "قبل ٣ ساعات" keeps its order inside a left-to-right row.',
    ],
    snippets: [
      defineSnippet({
        id: 'relative-time-react-anatomy',
        language: 'tsx',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<time\n  data-ui="relative-time"\n  data-part="root"\n  datetime="2026-03-12T12:00:00.000Z"\n  title="Thursday, March 12, 2026 at 12:00 PM UTC"\n  data-format="long"\n  data-numeric="auto"\n>\n  3 hours ago\n  <span data-part="full"> Thursday, March 12, 2026 at 12:00 PM UTC</span>\n</time>;',
      }),
      defineSnippet({
        id: 'relative-time-theming',
        language: 'css',
        label: 'Retuning RelativeTime for an application',
        source:
          "[data-ui='relative-time'] {\n  --slotted-relative-time-color: var(--slotted-text-muted);\n}",
      }),
    ],
  },
} as const;
