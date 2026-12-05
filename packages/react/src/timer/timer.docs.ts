import timerTokens from '@slotted/styles/timer/tokens.json';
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

const TIMER_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-timer-color': 'The color of the value. Absent, the text color around it.',
  '--slotted-timer-warning': 'The color at the warning threshold. Absent, the warning text tone.',
  '--slotted-timer-danger':
    'The color at the danger threshold and past a deadline. Absent, the danger text tone.',
  '--slotted-timer-gap': 'The space between the ring and the value.',
  '--slotted-timer-ring-size': 'The diameter of the ring. Absent, the font size.',
  '--slotted-timer-ring-stroke': 'The stroke of the ring, in its viewBox units.',
  '--slotted-timer-paused-period': 'How long a paused value takes to fade out and back.',
  '--slotted-timer-paused-opacity': 'The opacity a paused value fades to.',
};

export const REACT_TIMER_TOKENS = (timerTokens as readonly string[]).map((name) => ({
  name,
  purpose: TIMER_TOKEN_PURPOSES[name] ?? 'Theme-owned Timer decision',
}));

const imports: ReferenceImport = {
  source: "import { Timer, TimerDefaultsProvider, TimerRing } from '@slotted/react/timer';",
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'span',
    required: true,
    purpose:
      'The timer. It carries data-ui="timer", role="timer", data-format, data-tone past a threshold, and data-paused, data-complete and data-overdue in those states.',
  },
  {
    part: 'value',
    element: 'span',
    required: true,
    purpose: 'The text that changes, in tabular digits so its width holds.',
  },
  {
    part: 'ring',
    element: 'span',
    required: false,
    purpose:
      'A progress circle drawn before the value with the share left, hidden from assistive technology.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'A deadline, driven by the controls below the canvas.',
    snippet: defineSnippet({
      id: 'timer-react-playground',
      language: 'tsx',
      label: 'Playground',
      source:
        '<Timer deadline={due} label="First reply due" warnAt={30 * MINUTE} dangerAt={10 * MINUTE} />;',
    }),
  },
  {
    id: 'sla',
    title: 'Service levels',
    note: 'A deadline per ticket; warnAt and dangerAt turn the tone as the time left shrinks.',
    snippet: defineSnippet({
      id: 'timer-react-sla',
      language: 'tsx',
      label: 'Service levels',
      source: '<Timer deadline={ticket.due} warnAt={30 * MINUTE} dangerAt={10 * MINUTE} />;',
    }),
  },
  {
    id: 'otp',
    title: 'A code that can be sent again',
    note: 'onComplete fires once, when the deadline is reached on screen; a new deadline starts the count again.',
    snippet: defineSnippet({
      id: 'timer-react-otp',
      language: 'tsx',
      label: 'A code that can be sent again',
      source: '<Timer deadline={sentAt + 60_000} onComplete={() => setExpired(true)} />;',
    }),
  },
  {
    id: 'stopwatch',
    title: 'A stopwatch',
    note: 'Without a deadline or a duration the timer counts up while it runs.',
    snippet: defineSnippet({
      id: 'timer-react-stopwatch',
      language: 'tsx',
      label: 'A stopwatch',
      source: '<Timer key={call} running={running} warnAt={5 * MINUTE} />;',
    }),
  },
  {
    id: 'paused',
    title: 'A countdown on hold',
    note: 'A duration counts down only while running; paused, the value breathes and keeps what is left.',
    snippet: defineSnippet({
      id: 'timer-react-paused',
      language: 'tsx',
      label: 'A countdown on hold',
      source: '<Timer duration={25 * MINUTE} running={running} />;',
    }),
  },
  {
    id: 'overdue',
    title: 'Past the deadline',
    note: 'Past its deadline a timer counts how late it is: a minus sign in digits, overdue in words, always in danger.',
    snippet: defineSnippet({
      id: 'timer-react-overdue',
      language: 'tsx',
      label: 'Past the deadline',
      source: '<Timer deadline={due} format="words" />;',
    }),
  },
  {
    id: 'background',
    title: 'A tab in the background',
    note: 'The time is read from the clock, never added up from ticks, so a throttled or hidden tab never falls behind.',
    snippet: defineSnippet({
      id: 'timer-react-background',
      language: 'tsx',
      label: 'A tab in the background',
      source: '<Timer deadline={locksAt} />;',
    }),
  },
  {
    id: 'ring',
    title: 'With a ring',
    note: 'TimerRing draws the share left when the length is known: a duration, or a deadline with from.',
    snippet: defineSnippet({
      id: 'timer-react-ring',
      language: 'tsx',
      label: 'With a ring',
      source: '<Timer deadline={sent + 60_000} from={sent}>\n  <TimerRing />\n</Timer>;',
    }),
  },
  {
    id: 'locale',
    title: 'The locale writes the words',
    note: 'Words and digits come from the locale in force.',
    snippet: defineSnippet({
      id: 'timer-react-locale',
      language: 'tsx',
      label: 'The locale writes the words',
      source:
        '<SlottedProvider locale="pt-BR" catalogs={{ \'pt-BR\': PT_BR }}>\n  <Timer deadline={due} format="words" />\n</SlottedProvider>;',
    }),
  },
  {
    id: 'composition',
    title: 'Composition and escape hatches',
    note: 'The defaults provider states the format once; a timer that states its own still wins, and every native attribute reaches the span.',
    snippet: defineSnippet({
      id: 'timer-react-composition',
      language: 'tsx',
      label: 'Composition and escape hatches',
      source:
        '<TimerDefaultsProvider format="words">\n  <Timer deadline={due} />\n</TimerDefaultsProvider>;',
    }),
  },
  {
    id: 'accessibility',
    title: 'What a reader hears',
    note: 'The root has the timer role and the label as its name. Nothing is announced each second; a polite announcement is made at each threshold and at the end.',
    snippet: defineSnippet({
      id: 'timer-react-accessibility',
      language: 'tsx',
      label: 'What a reader hears',
      source: '<Timer deadline={due} label="Reply due" warnAt={5 * MINUTE} />;',
    }),
  },
];

export const REACT_TIMER_DOCS = {
  timer: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'deadline',
        'Date | number | string',
        '—',
        'Timer',
        'Counts down to this instant, then counts how late it is.',
      ],
      [
        'from',
        'Date | number | string',
        '—',
        'Timer',
        'Where a deadline countdown started, so a ring can draw the share left.',
      ],
      [
        'duration',
        'number',
        '—',
        'Timer',
        'Counts down this many milliseconds of run time. Without it or a deadline, the timer counts up.',
      ],
      [
        'running',
        'boolean',
        '—',
        'Timer',
        'Whether it runs. Passing it makes the state controlled. A deadline always runs.',
      ],
      ['defaultRunning', 'boolean', 'true', 'Timer', 'Whether it starts running.'],
      [
        'warnAt',
        'number | null',
        'null',
        'Timer',
        'Milliseconds left, or run when counting up, that turn the value to the warning tone.',
      ],
      [
        'dangerAt',
        'number | null',
        'null',
        'Timer',
        'The same for the danger tone. A deadline that passed is always in danger.',
      ],
      [
        'format',
        "'digital' | 'words'",
        'digital',
        'Timer',
        'Digits, 1:05:09, or words, 1 hr 5 min left.',
      ],
      [
        'label',
        'string',
        '—',
        'Timer',
        'What the timer measures, for its name and its announcements.',
      ],
      [
        'messages',
        'PartialMessages<TimerMessages>',
        '—',
        'Timer',
        'Words laid over the catalog of the locale in force.',
      ],
      [
        'onRunningChange',
        '(running, request) => void',
        '—',
        'Timer',
        'Called with every request to run or stop; the reason is timeout when a countdown ends.',
      ],
      [
        'onComplete',
        '() => void',
        '—',
        'Timer',
        'Called once when a countdown reaches zero on screen.',
      ],
      ['children', 'ReactNode', '—', 'Timer', 'A TimerRing, drawn before the value.'],
      [
        'render',
        '(props) => ReactNode',
        '—',
        'Timer',
        'Renders a different element with the same props.',
      ],
      ['className', 'string', '—', 'Timer', 'Class names, forwarded untouched.'],
    ]),
    composition: apiRows([
      [
        'TimerRing',
        'span props',
        '—',
        'Part',
        'Draws the share left as a ring before the value; nothing when the length is unknown.',
      ],
      [
        'TimerDefaultsProvider',
        'Partial<TimerDefaults>',
        '—',
        'Provider',
        'Sets the format once; an explicit prop still wins.',
      ],
      ['key', 'React key', '—', 'Timer', 'A new key starts a timer from zero.'],
      [
        'render',
        '(props) => ReactNode',
        '—',
        'Timer',
        'Substitutes the element; the props carry data-ui and the parts.',
      ],
    ]),
    accessibility: [
      'The root has the timer role, named by the label; its implicit live region is off, so the changing text is not read every second.',
      'A polite announcement is made when the timer crosses warnAt or dangerAt and when it ends: "Reply due: 5 min left", "Reply due: Time is up".',
      'Announcements are always in words, whatever the format shown.',
      'Status is never carried by color alone: overdue is written with a minus sign or the word overdue.',
      'A deadline renders no time on the server; the browser reads its own clock before the first paint.',
      'The ring is decorative; the value is what a reader hears.',
    ],
    snippets: [
      defineSnippet({
        id: 'timer-react-anatomy',
        language: 'tsx',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<span\n  data-ui="timer"\n  data-part="root"\n  role="timer"\n  aria-label="Reply due"\n  data-format="digital"\n  data-tone="warning"\n>\n  <span data-part="value">04:12</span>\n</span>;',
      }),
      defineSnippet({
        id: 'timer-theming',
        language: 'css',
        label: 'Retuning Timer for an application',
        source:
          "[data-ui='timer'] {\n  --slotted-timer-warning: oklch(0.62 0.15 70);\n  --slotted-timer-ring-size: 1.25em;\n}",
      }),
    ],
  },
} as const;
