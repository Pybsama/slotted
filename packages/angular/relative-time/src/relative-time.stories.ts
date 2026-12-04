import { Component, computed, inject, input } from '@angular/core';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { provideSlotted } from '@slotted/angular/i18n';
import { SlText } from '@slotted/angular/typography';

import { SlRelativeTime } from './relative-time';
import { provideRelativeTimeDefaults } from './relative-time-defaults';
import type { RelativeTimeNumeric, RelativeTimeStyle } from './relative-time-defaults';
import { ANGULAR_RELATIVE_TIME_DOCS, ANGULAR_RELATIVE_TIME_TOKENS } from './relative-time.docs';

interface RelativeTimeStoryArgs {
  value: number;
  format: RelativeTimeStyle;
  numeric: RelativeTimeNumeric;
  absoluteAfter: number;
  live: boolean;
}

/** Every instant below is measured from the moment the page loaded. */
const LOADED = Date.now();
const FIXED = {
  loaded: LOADED,
  generated: Date.UTC(2026, 2, 12, 9, 30),
  closed: Date.UTC(2026, 2, 12, 6, 0),
};

/** An instant written in the language it is given, for the scene that sets four side by side. */
@Component({
  selector: 'sb-relative-time-in-locale',
  imports: [SlRelativeTime],
  providers: [
    provideSlotted(() => {
      const row = inject(RelativeTimeInLocale);

      return { locale: computed(() => row.locale()) };
    }),
  ],
  template: `<time slRelativeTime [value]="value()" [attr.lang]="locale()"></time>`,
})
class RelativeTimeInLocale {
  readonly locale = input.required<string>();
  readonly value = input.required<number>();
}

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(ANGULAR_RELATIVE_TIME_DOCS.relativeTime.scenes, {
    playground: Playground,
    feed: Feed,
    future: Future,
    formats: Formats,
    threshold: Threshold,
    table: Table,
    locale: Locale,
    live: Live,
    server: Server,
    content: Content,
    accessibility: Accessibility,
    composition: Composition,
  }) as never;

const meta: Meta<RelativeTimeStoryArgs> = {
  title: 'Components/RelativeTime',
  component: SlRelativeTime,
  decorators: [moduleMetadata({ imports: [RelativeTimeInLocale, SlRelativeTime, SlText] })],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'RelativeTime',
        description: 'An instant written relative to now, kept current.',
        framework: 'Angular',
        ...ANGULAR_RELATIVE_TIME_DOCS.relativeTime,
        tokens: ANGULAR_RELATIVE_TIME_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
};

export default meta;
type Story = StoryObj<RelativeTimeStoryArgs>;

/** One demonstration: its name, what to look at, and a two-column list of label and instant. */
const scene = (label: string, note: string, rows: string) => `
  <section class="slotted-demo-scene">
    <header class="slotted-demo-scene__header">
      <span class="slotted-demo-scene__label">${label}</span>
      <span class="slotted-demo-scene__note">${note}</span>
    </header>
    <div class="slotted-demo-stage" data-align="start" data-layout="block">
      <div class="slotted-demo-rows">${rows}</div>
    </div>
  </section>`;

export const Playground: Story = {
  args: {
    value: LOADED - 42 * 60_000,
    format: 'long',
    numeric: 'auto',
    absoluteAfter: 7,
    live: true,
  },
  parameters: { ...scenario('playground'), controls: { disable: false } },
  render: (args) => ({
    props: args,
    template: `
      <div class="slotted-demo-stage" data-layout="prose">
        <p slText>Ernst Handel paid invoice INV-2041 <time slRelativeTime [value]="value" [format]="format" [numeric]="numeric" [absoluteAfter]="absoluteAfter" [live]="live"></time>.</p>
      </div>`,
  }),
};

export const Feed: Story = {
  parameters: scenario('feed'),
  render: () => ({
    props: FIXED,
    template: scene(
      'Order activity, newest first',
      'Each row is one instant from the last minute to three years ago; the last two read as dates.',
      `<span slText>Order SO-10431 placed</span><time slRelativeTime [value]="loaded - 0"></time><span slText>Pick list printed at Reno</span><time slRelativeTime [value]="loaded - 240000"></time><span slText>SO-10428 shipped from Columbus</span><time slRelativeTime [value]="loaded - 7800000"></time><span slText>Return RMA-311 received</span><time slRelativeTime [value]="loaded - 97200000"></time><span slText>Supplier prices updated</span><time slRelativeTime [value]="loaded - 259200000"></time><span slText>Warehouse Savannah opened</span><time slRelativeTime [value]="loaded - 1987200000"></time><span slText>Alfreds Futterkiste joined</span><time slRelativeTime [value]="loaded - 94608000000"></time>`,
    ),
  }),
};

export const Future: Story = {
  parameters: scenario('future'),
  render: () => ({
    props: FIXED,
    template: scene(
      'Inbound shipments',
      'Arrivals ahead of now count down to it, then read as the past.',
      `<span slText>SH-2207 · Federal Shipping</span><time slRelativeTime [value]="loaded + 8100000"></time><span slText>SH-2208 · United Package</span><time slRelativeTime [value]="loaded + 93600000"></time><span slText>SH-2209 · Speedy Express</span><time slRelativeTime [value]="loaded + 345600000"></time>`,
    ),
  }),
};

export const Formats: Story = {
  parameters: scenario('formats'),
  render: () => ({
    props: FIXED,
    template: scene(
      'One instant, three lengths',
      'The same three hours and twenty minutes in long, short and narrow.',
      `<span slText>long</span><time slRelativeTime [value]="loaded - 12000000" format="long"></time><span slText>short</span><time slRelativeTime [value]="loaded - 12000000" format="short"></time><span slText>narrow</span><time slRelativeTime [value]="loaded - 12000000" format="narrow"></time>`,
    ),
  }),
};

export const Threshold: Story = {
  parameters: scenario('threshold'),
  render: () => ({
    props: FIXED,
    template: scene(
      'Ten days ago, under three thresholds',
      'After one day and after a week it is a date; with null it is still a distance.',
      `<span slText>After one day</span><time slRelativeTime [value]="loaded - 864000000" [absoluteAfter]="1"></time><span slText>After a week (default)</span><time slRelativeTime [value]="loaded - 864000000"></time><span slText>Never</span><time slRelativeTime [value]="loaded - 864000000" [absoluteAfter]="null"></time>`,
    ),
  }),
};

export const Table: Story = {
  parameters: scenario('table'),
  render: () => ({
    props: FIXED,
    template: scene(
      'The Updated column of open orders',
      'Short format, end-aligned, one line per row.',
      `<span slText>SO-10431 · QUICK-Stop</span><time slRelativeTime [value]="loaded - 360000" format="short"></time><span slText>SO-10430 · Ernst Handel</span><time slRelativeTime [value]="loaded - 10800000" format="short"></time><span slText>SO-10428 · Bon app’</span><time slRelativeTime [value]="loaded - 108000000" format="short"></time><span slText>SO-10421 · Folk och fä HB</span><time slRelativeTime [value]="loaded - 1036800000" format="short"></time>`,
    ),
  }),
};

export const Locale: Story = {
  parameters: scenario('locale'),
  render: () => ({
    props: FIXED,
    template: scene(
      'Yesterday in four languages',
      'Each row formats in its own locale: the words, the digits and the word for yesterday.',
      `<span slText>en-US</span><sb-relative-time-in-locale locale="en-US" [value]="loaded - 93600000"></sb-relative-time-in-locale><span slText>pt-BR</span><sb-relative-time-in-locale locale="pt-BR" [value]="loaded - 93600000"></sb-relative-time-in-locale><span slText>de-DE</span><sb-relative-time-in-locale locale="de-DE" [value]="loaded - 93600000"></sb-relative-time-in-locale><span slText>ar-EG</span><sb-relative-time-in-locale locale="ar-EG" [value]="loaded - 93600000"></sb-relative-time-in-locale>`,
    ),
  }),
};

export const Live: Story = {
  parameters: scenario('live'),
  render: () => ({
    props: FIXED,
    template: scene(
      'Inventory last synced',
      'Opened with the page: the seconds count, and at sixty the minute takes over.',
      `<span slText>Last synced</span><time slRelativeTime [value]="loaded - 0" numeric="always"></time>`,
    ),
  }),
};

export const Server: Story = {
  parameters: scenario('server'),
  render: () => ({
    props: FIXED,
    template: scene(
      'A report generated at 9:30',
      'now states the clock of the report and live={false} holds it: always three and a half hours.',
      `<span slText>Books closed</span><time slRelativeTime [value]="closed" [now]="generated" [live]="false" timeZone="UTC"></time>`,
    ),
  }),
};

export const Content: Story = {
  parameters: scenario('content'),
  render: () => ({
    props: FIXED,
    template: scene(
      'Values the application chose',
      'More than a year ahead with no threshold, a number in place of yesterday, and no instant at all.',
      `<span slText>Contract renewal</span><time slRelativeTime [value]="loaded + 34560000000" [absoluteAfter]="null"></time><span slText>Last login</span><time slRelativeTime [value]="loaded - 93600000" numeric="always"></time><span slText>Delivery not scheduled</span><time slRelativeTime value="">—</time>`,
    ),
  }),
};

export const Accessibility: Story = {
  parameters: scenario('accessibility'),
  render: () => ({
    props: FIXED,
    template: scene(
      'What each of these announces',
      'A reader hears "3 hours ago" and then the full date; the date itself is followed by the same full date.',
      `<span slText>Recent</span><time slRelativeTime [value]="loaded - 10800000"></time><span slText>Older than a week</span><time slRelativeTime [value]="loaded - 1036800000"></time>`,
    ),
  }),
};

export const Composition: Story = {
  decorators: [
    moduleMetadata({
      providers: [provideRelativeTimeDefaults({ format: 'short', absoluteAfter: null })],
    }),
  ],
  parameters: scenario('composition'),
  render: () => ({
    props: FIXED,
    template: scene(
      'The audit log',
      'The provider writes every entry short and never as a date; the last entry states its own threshold.',
      `<span slText>Price list approved</span><time slRelativeTime [value]="loaded - 2400000"></time><span slText>Credit limit raised</span><time slRelativeTime [value]="loaded - 3888000000"></time><span slText>Account created</span><time slRelativeTime [value]="loaded - 34560000000" [absoluteAfter]="30"></time>`,
    ),
  }),
};
