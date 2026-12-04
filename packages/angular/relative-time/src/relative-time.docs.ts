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

export const ANGULAR_RELATIVE_TIME_TOKENS = (relativeTimeTokens as readonly string[]).map(
  (name) => ({
    name,
    purpose: RELATIVE_TIME_TOKEN_PURPOSES[name] ?? 'Theme-owned RelativeTime decision',
  }),
);

const imports: ReferenceImport = {
  source:
    "import { SlRelativeTime, provideRelativeTimeDefaults } from '@slotted/angular/relative-time';",
  selector: 'time[slRelativeTime]',
  exportAs: 'slRelativeTime',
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
      id: 'relative-time-angular-playground',
      language: 'angular',
      label: 'Playground',
      source: '<time slRelativeTime [value]="paidAt"></time>',
    }),
  },
  {
    id: 'feed',
    title: 'An activity feed',
    note: 'From seconds to years: the distance while it is recent, then the date itself once it is more than a week old.',
    snippet: defineSnippet({
      id: 'relative-time-angular-feed',
      language: 'angular',
      label: 'An activity feed',
      source: '<time slRelativeTime [value]="event.at"></time>',
    }),
  },
  {
    id: 'future',
    title: 'The future',
    note: 'An instant ahead reads "in 2 hours" and "tomorrow"; it counts down to now and then reads as the past without any input changing.',
    snippet: defineSnippet({
      id: 'relative-time-angular-future',
      language: 'angular',
      label: 'The future',
      source: '<time slRelativeTime [value]="arrival.eta"></time>',
    }),
  },
  {
    id: 'formats',
    title: 'How long the words are',
    note: 'format sets the length of the words: long writes "3 hours ago", short "3 hr. ago", narrow "3h ago", for a column with no room.',
    snippet: defineSnippet({
      id: 'relative-time-angular-formats',
      language: 'angular',
      label: 'How long the words are',
      source: '<time slRelativeTime [value]="syncedAt" format="short"></time>',
    }),
  },
  {
    id: 'threshold',
    title: 'When the date itself is written',
    note: 'absoluteAfter is the number of days after which the date replaces the distance; null keeps the distance at any age.',
    snippet: defineSnippet({
      id: 'relative-time-angular-threshold',
      language: 'angular',
      label: 'When the date itself is written',
      source:
        '<time slRelativeTime [value]="receivedAt" [absoluteAfter]="1"></time>\n<time slRelativeTime [value]="receivedAt" [absoluteAfter]="null"></time>',
    }),
  },
  {
    id: 'table',
    title: 'In a table cell',
    note: 'The words never wrap, so a narrow Updated column keeps one line per row; short format saves the room.',
    snippet: defineSnippet({
      id: 'relative-time-angular-table',
      language: 'angular',
      label: 'In a table cell',
      source:
        '<td slTableCell align="end">\n  <time slRelativeTime [value]="order.updatedAt" format="short"></time>\n</td>',
    }),
  },
  {
    id: 'locale',
    title: 'The locale writes the words',
    note: 'The words, the digits and the words for yesterday and tomorrow come from the locale in force; Arabic keeps its own order inside a left-to-right row.',
    snippet: defineSnippet({
      id: 'relative-time-angular-locale',
      language: 'ts',
      label: 'The locale writes the words',
      source: "providers: [provideSlotted({ locale: 'pt-BR' })];",
    }),
  },
  {
    id: 'live',
    title: 'Kept current',
    note: 'The words change at the instant they stop being true, from one clock the whole page shares; a hidden tab holds no timer and catches up when shown.',
    snippet: defineSnippet({
      id: 'relative-time-angular-live',
      language: 'angular',
      label: 'Kept current',
      source: '<time slRelativeTime [value]="syncedAt" numeric="always"></time>',
    }),
  },
  {
    id: 'server',
    title: 'A clock stated by the server',
    note: 'now is the clock of the first paint: a server states it so the browser draws the same words, and live={false} keeps them there.',
    snippet: defineSnippet({
      id: 'relative-time-angular-server',
      language: 'angular',
      label: 'A clock stated by the server',
      source: '<time slRelativeTime [value]="closedAt" [now]="generatedAt" [live]="false"></time>',
    }),
  },
  {
    id: 'content',
    title: 'Content the application chose',
    note: 'A renewal more than a year ahead with no threshold, numeric="always" for "1 day ago" in place of "yesterday", and the placeholder for a missing instant.',
    snippet: defineSnippet({
      id: 'relative-time-angular-content',
      language: 'angular',
      label: 'Content the application chose',
      source:
        '<time slRelativeTime [value]="renewsAt" [absoluteAfter]="null"></time>\n<time slRelativeTime value="">—</time>',
    }),
  },
  {
    id: 'composition',
    title: 'Composition and escape hatches',
    note: 'The provider states the format and the threshold once; an instant that states its own still wins, and every native attribute reaches the time element.',
    snippet: defineSnippet({
      id: 'relative-time-angular-composition',
      language: 'ts',
      label: 'Composition and escape hatches',
      source: "providers: [provideRelativeTimeDefaults({ format: 'short', absoluteAfter: null })];",
    }),
  },
  {
    id: 'accessibility',
    title: 'What a reader hears',
    note: 'The words are read, then the weekday, date, time and zone; nothing is announced as the words change, because an announcement every minute is noise.',
    snippet: defineSnippet({
      id: 'relative-time-angular-accessibility',
      language: 'angular',
      label: 'What a reader hears',
      source: '<time slRelativeTime [value]="paidAt"></time>',
    }),
  },
];

export const ANGULAR_RELATIVE_TIME_DOCS = {
  relativeTime: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'value',
        'Date | number | string',
        '—',
        'slRelativeTime',
        'The instant: a Date, milliseconds since the epoch, or an ISO 8601 text.',
      ],
      [
        'now',
        'number',
        '—',
        'slRelativeTime',
        'The clock of the first paint, in milliseconds since the epoch. Without it the first paint is the date itself.',
      ],
      [
        'format',
        "'long' | 'short' | 'narrow'",
        'long',
        'slRelativeTime',
        'How long the words are: "3 hours ago", "3 hr. ago", "3h ago".',
      ],
      [
        'numeric',
        "'auto' | 'always'",
        'auto',
        'slRelativeTime',
        'auto writes "yesterday" and "now" where the locale has a word; always writes the number.',
      ],
      [
        'absoluteAfter',
        'number | null',
        '7',
        'slRelativeTime',
        'Days after which the date itself is written; null never writes it.',
      ],
      [
        'live',
        'boolean',
        'true',
        'slRelativeTime',
        'Keeps the words current; false draws them once.',
      ],
      [
        'timeZone',
        'string',
        '—',
        'slRelativeTime',
        'The zone the date and the time are written in; the runtime’s when absent.',
      ],
    ]),
    composition: apiRows([
      [
        'provideRelativeTimeDefaults',
        '(defaults: Partial<RelativeTimeDefaults>) => Provider',
        '—',
        'Provider',
        'Sets the format, the threshold, live and the zone once; an explicit input still wins.',
      ],
      [
        'time[slRelativeTime]',
        'selector',
        '—',
        'slRelativeTime',
        'The component is written on the page’s own time element.',
      ],
      [
        'content',
        'projected',
        '—',
        'slRelativeTime',
        'Drawn as the placeholder when value names no instant.',
      ],
      [
        'title',
        'attribute',
        '—',
        'slRelativeTime',
        'A static title the page writes wins over the full date.',
      ],
    ]),
    accessibility: [
      'The root is the HTML time element, whose datetime attribute carries the instant for a machine; the words are for a reader.',
      'A reader hears the words and then the full date, so "3 hours ago" is followed by the afternoon it means; the same full date is the tooltip.',
      'Nothing is announced as the words change: there is no live region, because a change of words every minute would interrupt whatever the reader is doing.',
      'The words never wrap and are isolated for bidirectional text, so "قبل ٣ ساعات" keeps its order inside a left-to-right row.',
    ],
    snippets: [
      defineSnippet({
        id: 'relative-time-angular-anatomy',
        language: 'angular',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<time\n  data-ui="relative-time"\n  data-part="root"\n  datetime="2026-03-12T12:00:00.000Z"\n  title="Thursday, March 12, 2026 at 12:00 PM UTC"\n  data-format="long"\n  data-numeric="auto"\n>\n  3 hours ago\n  <span data-part="full"> Thursday, March 12, 2026 at 12:00 PM UTC</span>\n</time>',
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
