import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

import { SlottedProvider } from '../i18n';
import { Text } from '../typography';
import { RelativeTime } from './relative-time';
import { RelativeTimeDefaultsProvider } from './relative-time-defaults';
import { REACT_RELATIVE_TIME_DOCS, REACT_RELATIVE_TIME_TOKENS } from './relative-time.docs';

/** Every instant below is measured from the moment the page loaded. */
const LOADED = Date.now();
const GENERATED = Date.UTC(2026, 2, 12, 9, 30);
const CLOSED = Date.UTC(2026, 2, 12, 6, 0);

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(REACT_RELATIVE_TIME_DOCS.relativeTime.scenes, {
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

const meta = {
  title: 'Components/RelativeTime',
  component: RelativeTime,
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'RelativeTime',
        description: 'An instant written relative to now, kept current.',
        framework: 'React',
        ...REACT_RELATIVE_TIME_DOCS.relativeTime,
        tokens: REACT_RELATIVE_TIME_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
} satisfies Meta<typeof RelativeTime>;

export default meta;
type Story = StoryObj<typeof meta>;

interface SceneProps {
  children: ReactNode;
  label: string;
  note: string;
}

/** One demonstration: its name, what to look at, and a two-column list of label and instant. */
function Scene({ children, label, note }: SceneProps) {
  return (
    <section className="slotted-demo-scene">
      <header className="slotted-demo-scene__header">
        <span className="slotted-demo-scene__label">{label}</span>
        <span className="slotted-demo-scene__note">{note}</span>
      </header>
      <div className="slotted-demo-stage" data-align="start" data-layout="block">
        <div className="slotted-demo-rows">{children}</div>
      </div>
    </section>
  );
}

export const Playground: Story = {
  args: {
    value: LOADED - 42 * 60_000,
    format: 'long',
    numeric: 'auto',
    absoluteAfter: 7,
    live: true,
  },
  parameters: { ...scenario('playground'), controls: { disable: false } },
  render: (args) => (
    <div className="slotted-demo-stage" data-layout="prose">
      <Text>
        Ernst Handel paid invoice INV-2041 <RelativeTime {...args} />.
      </Text>
    </div>
  ),
};

export const Feed: Story = {
  args: { value: LOADED },
  parameters: scenario('feed'),
  render: () => (
    <Scene
      label={'Order activity, newest first'}
      note={
        'Each row is one instant from the last minute to three years ago; the last two read as dates.'
      }
    >
      <Text>Order SO-10431 placed</Text>
      <RelativeTime value={LOADED - 0} />
      <Text>Pick list printed at Reno</Text>
      <RelativeTime value={LOADED - 240000} />
      <Text>SO-10428 shipped from Columbus</Text>
      <RelativeTime value={LOADED - 7800000} />
      <Text>Return RMA-311 received</Text>
      <RelativeTime value={LOADED - 97200000} />
      <Text>Supplier prices updated</Text>
      <RelativeTime value={LOADED - 259200000} />
      <Text>Warehouse Savannah opened</Text>
      <RelativeTime value={LOADED - 1987200000} />
      <Text>Alfreds Futterkiste joined</Text>
      <RelativeTime value={LOADED - 94608000000} />
    </Scene>
  ),
};

export const Future: Story = {
  args: { value: LOADED },
  parameters: scenario('future'),
  render: () => (
    <Scene
      label={'Inbound shipments'}
      note={'Arrivals ahead of now count down to it, then read as the past.'}
    >
      <Text>SH-2207 · Federal Shipping</Text>
      <RelativeTime value={LOADED + 8100000} />
      <Text>SH-2208 · United Package</Text>
      <RelativeTime value={LOADED + 93600000} />
      <Text>SH-2209 · Speedy Express</Text>
      <RelativeTime value={LOADED + 345600000} />
    </Scene>
  ),
};

export const Formats: Story = {
  args: { value: LOADED },
  parameters: scenario('formats'),
  render: () => (
    <Scene
      label={'One instant, three lengths'}
      note={'The same three hours and twenty minutes in long, short and narrow.'}
    >
      <Text>long</Text>
      <RelativeTime value={LOADED - 12000000} format="long" />
      <Text>short</Text>
      <RelativeTime value={LOADED - 12000000} format="short" />
      <Text>narrow</Text>
      <RelativeTime value={LOADED - 12000000} format="narrow" />
    </Scene>
  ),
};

export const Threshold: Story = {
  args: { value: LOADED },
  parameters: scenario('threshold'),
  render: () => (
    <Scene
      label={'Ten days ago, under three thresholds'}
      note={'After one day and after a week it is a date; with null it is still a distance.'}
    >
      <Text>After one day</Text>
      <RelativeTime value={LOADED - 864000000} absoluteAfter={1} />
      <Text>After a week (default)</Text>
      <RelativeTime value={LOADED - 864000000} />
      <Text>Never</Text>
      <RelativeTime value={LOADED - 864000000} absoluteAfter={null} />
    </Scene>
  ),
};

export const Table: Story = {
  args: { value: LOADED },
  parameters: scenario('table'),
  render: () => (
    <Scene
      label={'The Updated column of open orders'}
      note={'Short format, end-aligned, one line per row.'}
    >
      <Text>SO-10431 · QUICK-Stop</Text>
      <RelativeTime value={LOADED - 360000} format="short" />
      <Text>SO-10430 · Ernst Handel</Text>
      <RelativeTime value={LOADED - 10800000} format="short" />
      <Text>SO-10428 · Bon app’</Text>
      <RelativeTime value={LOADED - 108000000} format="short" />
      <Text>SO-10421 · Folk och fä HB</Text>
      <RelativeTime value={LOADED - 1036800000} format="short" />
    </Scene>
  ),
};

export const Locale: Story = {
  args: { value: LOADED },
  parameters: scenario('locale'),
  render: () => (
    <Scene
      label={'Yesterday in four languages'}
      note={'Each row formats in its own locale: the words, the digits and the word for yesterday.'}
    >
      <Text>en-US</Text>
      <SlottedProvider locale="en-US">
        <RelativeTime value={LOADED - 93600000} />
      </SlottedProvider>
      <Text>pt-BR</Text>
      <SlottedProvider locale="pt-BR">
        <RelativeTime value={LOADED - 93600000} />
      </SlottedProvider>
      <Text>de-DE</Text>
      <SlottedProvider locale="de-DE">
        <RelativeTime value={LOADED - 93600000} />
      </SlottedProvider>
      <Text>ar-EG</Text>
      <SlottedProvider locale="ar-EG">
        <RelativeTime value={LOADED - 93600000} />
      </SlottedProvider>
    </Scene>
  ),
};

export const Live: Story = {
  args: { value: LOADED },
  parameters: scenario('live'),
  render: () => (
    <Scene
      label={'Inventory last synced'}
      note={'Opened with the page: the seconds count, and at sixty the minute takes over.'}
    >
      <Text>Last synced</Text>
      <RelativeTime value={LOADED - 0} numeric="always" />
    </Scene>
  ),
};

export const Server: Story = {
  args: { value: LOADED },
  parameters: scenario('server'),
  render: () => (
    <Scene
      label={'A report generated at 9:30'}
      note={
        'now states the clock of the report and live={false} holds it: always three and a half hours.'
      }
    >
      <Text>Books closed</Text>
      <RelativeTime value={CLOSED} now={GENERATED} live={false} timeZone="UTC" />
    </Scene>
  ),
};

export const Content: Story = {
  args: { value: LOADED },
  parameters: scenario('content'),
  render: () => (
    <Scene
      label={'Values the application chose'}
      note={
        'More than a year ahead with no threshold, a number in place of yesterday, and no instant at all.'
      }
    >
      <Text>Contract renewal</Text>
      <RelativeTime value={LOADED + 34560000000} absoluteAfter={null} />
      <Text>Last login</Text>
      <RelativeTime value={LOADED - 93600000} numeric="always" />
      <Text>Delivery not scheduled</Text>
      <RelativeTime value="" placeholder="—" />
    </Scene>
  ),
};

export const Accessibility: Story = {
  args: { value: LOADED },
  parameters: scenario('accessibility'),
  render: () => (
    <Scene
      label={'What each of these announces'}
      note={
        'A reader hears "3 hours ago" and then the full date; the date itself is followed by the same full date.'
      }
    >
      <Text>Recent</Text>
      <RelativeTime value={LOADED - 10800000} />
      <Text>Older than a week</Text>
      <RelativeTime value={LOADED - 1036800000} />
    </Scene>
  ),
};

export const Composition: Story = {
  args: { value: LOADED },
  parameters: scenario('composition'),
  render: () => (
    <RelativeTimeDefaultsProvider format="short" absoluteAfter={null}>
      <Scene
        label={'The audit log'}
        note={
          'The provider writes every entry short and never as a date; the last entry states its own threshold.'
        }
      >
        <Text>Price list approved</Text>
        <RelativeTime value={LOADED - 2400000} />
        <Text>Credit limit raised</Text>
        <RelativeTime value={LOADED - 3888000000} />
        <Text>Account created</Text>
        <RelativeTime value={LOADED - 34560000000} absoluteAfter={30} />
      </Scene>
    </RelativeTimeDefaultsProvider>
  ),
};
