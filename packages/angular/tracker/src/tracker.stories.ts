import { Component, computed, signal } from '@angular/core';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { provideSlotted } from '@slotted/angular/i18n';
import { SlText } from '@slotted/angular/typography';
import { PT_BR } from '@slotted/core/i18n/pt-BR';
import type { TrackerItem } from '@slotted/core/tracker';

import { SlTracker } from './tracker';
import { SlTrackerBar } from './tracker-bar';
import { provideTrackerDefaults } from './tracker-defaults';
import type { TrackerSize } from './tracker-defaults';
import {
  SlTrackerHeader,
  SlTrackerLabel,
  SlTrackerLegend,
  SlTrackerSummary,
} from './tracker-parts';
import { ANGULAR_TRACKER_DOCS, ANGULAR_TRACKER_TOKENS } from './tracker.docs';

const STATUS = { s: 'success', w: 'warning', d: 'danger', m: 'info', u: 'unknown' } as const;
const LABEL = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const FIRST_DAY = Date.UTC(2026, 8, 6);
const DAY = 86_400_000;

/** One item per letter, oldest first: s no issues, w degraded, d down, m maintenance, u no data. */
const history = (codes: string, details: Record<number, string> = {}): TrackerItem[] =>
  [...codes].map((code, index) => ({
    key: String(index),
    status: STATUS[code as keyof typeof STATUS],
    label: LABEL.format(FIRST_DAY + index * DAY),
    detail: details[index],
  }));

const NINETY = history(
  'ssssssssssssssssssssssswwsssssssssssssssssssssssssssssssssdssssssssssssmsssssssssssswsssss',
  { 23: 'Degraded 41 min', 58: 'Down 12 min', 71: 'Maintenance 2 h' },
);
const MISSING = history(
  'uuuuuuuuuusssssssssssssswwssssssssssssssuuuuussssssssssssdssssssssssssmsssssssssssswsssss',
);
const MONTH = history('sssssssswsssssssssdssssssssmsss', { 18: 'Down 12 min: database failover' });
const BUILDS: TrackerItem[] = Array.from({ length: 40 }, (_, index) => {
  const failed = [6, 7, 19, 33].includes(index);
  const number = `#${4143 + index}`;

  return {
    key: number,
    status: failed ? 'danger' : 'success',
    label: number,
    detail: failed ? 'Failed' : 'Passed',
  };
});

const PARTS = [
  SlTracker,
  SlTrackerBar,
  SlTrackerHeader,
  SlTrackerLabel,
  SlTrackerLegend,
  SlTrackerSummary,
];

interface TrackerStoryArgs {
  size: TrackerSize;
}

/** The activate scene: the day pressed is written under the bar. */
@Component({
  selector: 'sb-tracker-activate',
  imports: [...PARTS, SlText],
  template: `<div slTracker [items]="month" activatable (activate)="selected.set($event)">
      <div slTrackerHeader><span slTrackerLabel>Payments</span></div>
      <div slTrackerBar></div>
    </div>
    <p slText tone="muted">{{ said() }}</p>`,
})
class TrackerActivateDemo {
  protected readonly month = MONTH;
  protected readonly selected = signal<readonly TrackerItem[]>([]);
  protected readonly said = computed(() => {
    const day = this.selected()[0];

    return day === undefined ? 'Select a day.' : `${day.label}: ${day.detail ?? 'No incidents'}`;
  });
}

/** A month named in Portuguese, for the scene that sets two locales side by side. */
@Component({
  selector: 'sb-tracker-in-portuguese',
  imports: [...PARTS],
  providers: [provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } })],
  template: `<div slTracker [items]="month" lang="pt-BR">
    <div slTrackerHeader><span slTrackerLabel>Português</span></div>
    <div slTrackerBar></div>
  </div>`,
})
class TrackerInPortuguese {
  protected readonly month = MONTH;
}

const DATA = { ninety: NINETY, missing: MISSING, month: MONTH, builds: BUILDS };

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(ANGULAR_TRACKER_DOCS.tracker.scenes, {
    playground: Playground,
    uptime: Uptime,
    narrow: Narrow,
    missing: Missing,
    builds: Builds,
    sizes: Sizes,
    activate: Activate,
    locale: Locale,
    composition: Composition,
    accessibility: Accessibility,
  }) as never;

const meta: Meta<TrackerStoryArgs> = {
  title: 'Components/Tracker',
  component: SlTracker,
  decorators: [moduleMetadata({ imports: [...PARTS, TrackerActivateDemo, TrackerInPortuguese] })],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Tracker',
        description: 'A row of blocks, one status per period.',
        framework: 'Angular',
        ...ANGULAR_TRACKER_DOCS.tracker,
        tokens: ANGULAR_TRACKER_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
};

export default meta;
type Story = StoryObj<TrackerStoryArgs>;

/** One demonstration: its name, what to look at, and the trackers in a column. */
const scene = (label: string, note: string, body: string) => `
  <section class="slotted-demo-scene">
    <header class="slotted-demo-scene__header">
      <span class="slotted-demo-scene__label">${label}</span>
      <span class="slotted-demo-scene__note">${note}</span>
    </header>
    <div class="slotted-demo-stage" data-align="start" data-layout="block">${body}</div>
  </section>`;

export const Playground: Story = {
  args: { size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  parameters: { ...scenario('playground'), controls: { disable: false } },
  render: (args) => ({
    props: { ...args, ...DATA },
    template: `
      <div class="slotted-demo-stage" data-layout="block">
        <div slTracker [items]="ninety" [size]="size"><div slTrackerHeader><span slTrackerLabel>Orders API</span><span slTrackerSummary>97.8% uptime</span></div><div slTrackerBar></div><div slTrackerLegend start="90 days ago" end="Today"></div></div>
      </div>`,
  }),
};

export const Uptime: Story = {
  parameters: scenario('uptime'),
  render: () => ({
    props: DATA,
    template: scene(
      'Orders API',
      'Ninety blocks, one per day.',
      `<div slTracker [items]="ninety"><div slTrackerHeader><span slTrackerLabel>Orders API</span><span slTrackerSummary>97.8% uptime</span></div><div slTrackerBar></div><div slTrackerLegend start="90 days ago" end="Today"></div></div>`,
    ),
  }),
};

export const Narrow: Story = {
  parameters: scenario('narrow'),
  render: () => ({
    props: DATA,
    template: scene(
      '280 pixels',
      'Each block stands for several days; the failed day keeps its block red.',
      `<div class="slotted-demo-measure" data-width="drawer"><div slTracker [items]="ninety"><div slTrackerHeader><span slTrackerLabel>Orders API</span><span slTrackerSummary>97.8% uptime</span></div><div slTrackerBar></div><div slTrackerLegend start="90 days ago" end="Today"></div></div></div>`,
    ),
  }),
};

export const Missing: Story = {
  parameters: scenario('missing'),
  render: () => ({
    props: DATA,
    template: scene(
      'Inventory sync',
      'Fifteen days with no reading draw empty slots.',
      `<div slTracker [items]="missing"><div slTrackerHeader><span slTrackerLabel>Inventory sync</span><span slTrackerSummary>No data for 15 days</span></div><div slTrackerBar></div><div slTrackerLegend start="90 days ago" end="Today"></div></div>`,
    ),
  }),
};

export const Builds: Story = {
  parameters: scenario('builds'),
  render: () => ({
    props: DATA,
    template: scene(
      'storefront · main',
      'Four failed builds of forty.',
      `<div slTracker [items]="builds"><div slTrackerHeader><span slTrackerLabel>storefront · main</span><span slTrackerSummary>36 of 40 passed</span></div><div slTrackerBar></div><div slTrackerLegend start="#4143" end="#4182"></div></div>`,
    ),
  }),
};

export const Sizes: Story = {
  parameters: scenario('sizes'),
  render: () => ({
    props: DATA,
    template: scene(
      'Three sizes',
      'sm, md and lg.',
      `<div slTracker [items]="month" size="sm"><div slTrackerHeader><span slTrackerLabel>Small</span></div><div slTrackerBar></div></div><div slTracker [items]="month" size="md"><div slTrackerHeader><span slTrackerLabel>Medium</span></div><div slTrackerBar></div></div><div slTracker [items]="month" size="lg"><div slTrackerHeader><span slTrackerLabel>Large</span></div><div slTrackerBar></div></div>`,
    ),
  }),
};

export const Activate: Story = {
  parameters: scenario('activate'),
  render: () => ({
    props: DATA,
    template: scene(
      'Payments',
      'Press a block, or Enter on it.',
      `<sb-tracker-activate></sb-tracker-activate>`,
    ),
  }),
};

export const Locale: Story = {
  parameters: scenario('locale'),
  render: () => ({
    props: DATA,
    template: scene(
      'Two locales',
      'The pt-BR blocks are named in Portuguese.',
      `<div slTracker [items]="month"><div slTrackerHeader><span slTrackerLabel>English</span></div><div slTrackerBar></div></div><sb-tracker-in-portuguese></sb-tracker-in-portuguese>`,
    ),
  }),
};

export const Composition: Story = {
  decorators: [moduleMetadata({ providers: [provideTrackerDefaults({ size: 'sm' })] })],
  parameters: scenario('composition'),
  render: () => ({
    props: DATA,
    template: scene(
      'A status page',
      'Every tracker drawn small, once.',
      `<div slTracker [items]="month"><div slTrackerHeader><span slTrackerLabel>Storefront</span><span slTrackerSummary>100%</span></div><div slTrackerBar></div></div><div slTracker [items]="month"><div slTrackerHeader><span slTrackerLabel>Checkout</span><span slTrackerSummary>93.5%</span></div><div slTrackerBar></div></div>`,
    ),
  }),
};

export const Accessibility: Story = {
  parameters: scenario('accessibility'),
  render: () => ({
    props: DATA,
    template: scene(
      'A named grid',
      'The grid is named Orders API and described by its summary.',
      `<div slTracker [items]="ninety"><div slTrackerHeader><span slTrackerLabel>Orders API</span><span slTrackerSummary>97.8% uptime</span></div><div slTrackerBar></div></div>`,
    ),
  }),
};
