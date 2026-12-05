import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { ReactNode } from 'react';

import { SlottedProvider } from '../i18n';
import { Text } from '../typography';
import { Tracker } from './tracker';
import { TrackerBar } from './tracker-bar';
import { TrackerDefaultsProvider } from './tracker-defaults';
import { TrackerHeader, TrackerLabel, TrackerLegend, TrackerSummary } from './tracker-parts';
import type { TrackerItem } from './tracker.types';
import { REACT_TRACKER_DOCS, REACT_TRACKER_TOKENS } from './tracker.docs';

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

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(REACT_TRACKER_DOCS.tracker.scenes, {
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

const meta = {
  title: 'Components/Tracker',
  component: Tracker,
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Tracker',
        description: 'A row of blocks, one status per period.',
        framework: 'React',
        ...REACT_TRACKER_DOCS.tracker,
        tokens: REACT_TRACKER_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
} satisfies Meta<typeof Tracker>;

export default meta;
type Story = StoryObj<typeof meta>;

interface SceneProps {
  children: ReactNode;
  label: string;
  note: string;
}

/** One demonstration: its name, what to look at, and the trackers in a column. */
function Scene({ children, label, note }: SceneProps) {
  return (
    <section className="slotted-demo-scene">
      <header className="slotted-demo-scene__header">
        <span className="slotted-demo-scene__label">{label}</span>
        <span className="slotted-demo-scene__note">{note}</span>
      </header>
      <div className="slotted-demo-stage" data-align="start" data-layout="block">
        {children}
      </div>
    </section>
  );
}

/** The activate scene: the day pressed is written under the bar. */
function ActivateDemo() {
  const [selected, setSelected] = useState<readonly TrackerItem[]>([]);
  const day = selected[0];

  return (
    <>
      <Tracker items={MONTH} onActivate={setSelected}>
        <TrackerHeader>
          <TrackerLabel>Payments</TrackerLabel>
        </TrackerHeader>
        <TrackerBar />
      </Tracker>
      <Text tone="muted">
        {day === undefined ? 'Select a day.' : `${day.label}: ${day.detail ?? 'No incidents'}`}
      </Text>
    </>
  );
}

export const Playground: Story = {
  args: { items: NINETY, size: 'md' },
  parameters: { ...scenario('playground'), controls: { disable: false, include: ['size'] } },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  render: (args) => (
    <div className="slotted-demo-stage" data-layout="block">
      <Tracker {...args}>
        <TrackerHeader>
          <TrackerLabel>Orders API</TrackerLabel>
          <TrackerSummary>97.8% uptime</TrackerSummary>
        </TrackerHeader>
        <TrackerBar />
        <TrackerLegend start="90 days ago" end="Today" />
      </Tracker>
    </div>
  ),
};

export const Uptime: Story = {
  args: { items: [] },
  parameters: scenario('uptime'),
  render: () => (
    <Scene label={'Orders API'} note={'Ninety blocks, one per day.'}>
      <Tracker items={NINETY}>
        <TrackerHeader>
          <TrackerLabel>Orders API</TrackerLabel>
          <TrackerSummary>97.8% uptime</TrackerSummary>
        </TrackerHeader>
        <TrackerBar />
        <TrackerLegend start="90 days ago" end="Today" />
      </Tracker>
    </Scene>
  ),
};

export const Narrow: Story = {
  args: { items: [] },
  parameters: scenario('narrow'),
  render: () => (
    <Scene
      label={'280 pixels'}
      note={'Each block stands for several days; the failed day keeps its block red.'}
    >
      <div className="slotted-demo-measure" data-width="drawer">
        <Tracker items={NINETY}>
          <TrackerHeader>
            <TrackerLabel>Orders API</TrackerLabel>
            <TrackerSummary>97.8% uptime</TrackerSummary>
          </TrackerHeader>
          <TrackerBar />
          <TrackerLegend start="90 days ago" end="Today" />
        </Tracker>
      </div>
    </Scene>
  ),
};

export const Missing: Story = {
  args: { items: [] },
  parameters: scenario('missing'),
  render: () => (
    <Scene label={'Inventory sync'} note={'Fifteen days with no reading draw empty slots.'}>
      <Tracker items={MISSING}>
        <TrackerHeader>
          <TrackerLabel>Inventory sync</TrackerLabel>
          <TrackerSummary>No data for 15 days</TrackerSummary>
        </TrackerHeader>
        <TrackerBar />
        <TrackerLegend start="90 days ago" end="Today" />
      </Tracker>
    </Scene>
  ),
};

export const Builds: Story = {
  args: { items: [] },
  parameters: scenario('builds'),
  render: () => (
    <Scene label={'storefront · main'} note={'Four failed builds of forty.'}>
      <Tracker items={BUILDS}>
        <TrackerHeader>
          <TrackerLabel>storefront · main</TrackerLabel>
          <TrackerSummary>36 of 40 passed</TrackerSummary>
        </TrackerHeader>
        <TrackerBar />
        <TrackerLegend start="#4143" end="#4182" />
      </Tracker>
    </Scene>
  ),
};

export const Sizes: Story = {
  args: { items: [] },
  parameters: scenario('sizes'),
  render: () => (
    <Scene label={'Three sizes'} note={'sm, md and lg.'}>
      <Tracker items={MONTH} size="sm">
        <TrackerHeader>
          <TrackerLabel>Small</TrackerLabel>
        </TrackerHeader>
        <TrackerBar />
      </Tracker>
      <Tracker items={MONTH} size="md">
        <TrackerHeader>
          <TrackerLabel>Medium</TrackerLabel>
        </TrackerHeader>
        <TrackerBar />
      </Tracker>
      <Tracker items={MONTH} size="lg">
        <TrackerHeader>
          <TrackerLabel>Large</TrackerLabel>
        </TrackerHeader>
        <TrackerBar />
      </Tracker>
    </Scene>
  ),
};

export const Activate: Story = {
  args: { items: [] },
  parameters: scenario('activate'),
  render: () => (
    <Scene label={'Payments'} note={'Press a block, or Enter on it.'}>
      <ActivateDemo />
    </Scene>
  ),
};

export const Locale: Story = {
  args: { items: [] },
  parameters: scenario('locale'),
  render: () => (
    <Scene label={'Two locales'} note={'The pt-BR blocks are named in Portuguese.'}>
      <Tracker items={MONTH}>
        <TrackerHeader>
          <TrackerLabel>English</TrackerLabel>
        </TrackerHeader>
        <TrackerBar />
      </Tracker>
      <SlottedProvider locale="pt-BR" catalogs={{ 'pt-BR': PT_BR }}>
        <Tracker items={MONTH} lang="pt-BR">
          <TrackerHeader>
            <TrackerLabel>Português</TrackerLabel>
          </TrackerHeader>
          <TrackerBar />
        </Tracker>
      </SlottedProvider>
    </Scene>
  ),
};

export const Composition: Story = {
  args: { items: [] },
  parameters: scenario('composition'),
  render: () => (
    <Scene label={'A status page'} note={'Every tracker drawn small, once.'}>
      <TrackerDefaultsProvider size="sm">
        <Tracker items={MONTH}>
          <TrackerHeader>
            <TrackerLabel>Storefront</TrackerLabel>
            <TrackerSummary>100%</TrackerSummary>
          </TrackerHeader>
          <TrackerBar />
        </Tracker>
        <Tracker items={MONTH}>
          <TrackerHeader>
            <TrackerLabel>Checkout</TrackerLabel>
            <TrackerSummary>93.5%</TrackerSummary>
          </TrackerHeader>
          <TrackerBar />
        </Tracker>
      </TrackerDefaultsProvider>
    </Scene>
  ),
};

export const Accessibility: Story = {
  args: { items: [] },
  parameters: scenario('accessibility'),
  render: () => (
    <Scene
      label={'A named grid'}
      note={'The grid is named Orders API and described by its summary.'}
    >
      <Tracker items={NINETY}>
        <TrackerHeader>
          <TrackerLabel>Orders API</TrackerLabel>
          <TrackerSummary>97.8% uptime</TrackerSummary>
        </TrackerHeader>
        <TrackerBar />
      </Tracker>
    </Scene>
  ),
};
