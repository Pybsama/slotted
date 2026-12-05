import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

import { SlottedProvider } from '../i18n';
import { Timer } from './timer';
import { TimerDefaultsProvider } from './timer-defaults';
import { TimerRing } from './timer-ring';
import { REACT_TIMER_DOCS, REACT_TIMER_TOKENS } from './timer.docs';

const MINUTE = 60_000;
const NOW = Date.now();

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(REACT_TIMER_DOCS.timer.scenes, {
    playground: Playground,
    sla: Sla,
    otp: Otp,
    stopwatch: Stopwatch,
    paused: Paused,
    overdue: Overdue,
    background: Background,
    ring: Ring,
    locale: Locale,
    composition: Composition,
    accessibility: Accessibility,
  }) as never;

const meta = {
  title: 'Components/Timer',
  component: Timer,
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Timer',
        description: 'A countdown to a deadline, or a stopwatch.',
        framework: 'React',
        ...REACT_TIMER_DOCS.timer,
        tokens: REACT_TIMER_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
} satisfies Meta<typeof Timer>;

export default meta;
type Story = StoryObj<typeof meta>;

interface SceneProps {
  children: ReactNode;
  label: string;
  note: string;
}

/** One demonstration: its name, what to look at, and the timers in a column. */
function Scene({ children, label, note }: SceneProps) {
  return (
    <section className="slotted-demo-scene">
      <header className="slotted-demo-scene__header">
        <span className="slotted-demo-scene__label">{label}</span>
        <span className="slotted-demo-scene__note">{note}</span>
      </header>
      <div className="slotted-demo-stage" data-align="start" data-layout="stack">
        {children}
      </div>
    </section>
  );
}

export const Playground: Story = {
  args: {
    deadline: NOW + 74 * MINUTE,
    format: 'digital',
    warnAt: 30 * MINUTE,
    dangerAt: 10 * MINUTE,
  },
  argTypes: { format: { control: 'inline-radio', options: ['digital', 'words'] } },
  parameters: { ...scenario('playground'), controls: { disable: false, include: ['format'] } },
  render: (args) => (
    <div className="slotted-demo-stage" data-layout="prose">
      <p>
        First reply due in <Timer {...args} label="First reply due" />
      </p>
    </div>
  ),
};

export const Sla: Story = {
  parameters: scenario('sla'),
  render: () => (
    <Scene label={'Three tickets'} note={'Neutral, warning and danger by what is left.'}>
      <Timer deadline={NOW + 74 * MINUTE} warnAt={30 * MINUTE} dangerAt={10 * MINUTE} />
      <Timer deadline={NOW + 22 * MINUTE} warnAt={30 * MINUTE} dangerAt={10 * MINUTE} />
      <Timer deadline={NOW + 6 * MINUTE} warnAt={30 * MINUTE} dangerAt={10 * MINUTE} />
    </Scene>
  ),
};

export const Otp: Story = {
  parameters: scenario('otp'),
  render: () => (
    <Scene label={'A one-minute code'} note={'The demo below ends after a minute.'}>
      <Timer deadline={NOW + MINUTE} label="New code available in" />
    </Scene>
  ),
};

export const Stopwatch: Story = {
  parameters: scenario('stopwatch'),
  render: () => (
    <Scene label={'Handling time'} note={'Counts up from zero.'}>
      <Timer label="Handling time" warnAt={5 * MINUTE} />
    </Scene>
  ),
};

export const Paused: Story = {
  parameters: scenario('paused'),
  render: () => (
    <Scene label={'A wave on hold'} note={'Paused at 25 minutes; the value breathes.'}>
      <Timer duration={25 * MINUTE} running={false} label="Wave 12 closes in" />
    </Scene>
  ),
};

export const Overdue: Story = {
  parameters: scenario('overdue'),
  render: () => (
    <Scene label={'Carrier pickup'} note={'Twelve minutes late, in digits and words.'}>
      <Timer deadline={NOW - 12 * MINUTE} label="Carrier pickup" />
      <Timer deadline={NOW - 12 * MINUTE} format="words" label="Carrier pickup" />
    </Scene>
  ),
};

export const Background: Story = {
  parameters: scenario('background'),
  render: () => (
    <Scene label={'Inventory count'} note={'Leave the tab and come back.'}>
      <Timer deadline={NOW + 10 * MINUTE} label="Count locks in" />
    </Scene>
  ),
};

export const Ring: Story = {
  parameters: scenario('ring'),
  render: () => (
    <Scene label={'Approve within'} note={'The ring drains with the minute.'}>
      <Timer deadline={NOW + MINUTE} from={NOW} label="Approve within">
        <TimerRing />
      </Timer>
    </Scene>
  ),
};

export const Locale: Story = {
  parameters: scenario('locale'),
  render: () => (
    <Scene label={'Two locales'} note={'English, then Portuguese words.'}>
      <Timer deadline={NOW + 252_000} format="words" />
      <SlottedProvider locale="pt-BR" catalogs={{ 'pt-BR': PT_BR }}>
        <Timer deadline={NOW + 252_000} format="words" />
      </SlottedProvider>
    </Scene>
  ),
};

export const Composition: Story = {
  parameters: scenario('composition'),
  render: () => (
    <Scene label={'A queue in words'} note={'Every timer written in words, once.'}>
      <TimerDefaultsProvider format="words">
        <Timer deadline={NOW + 95 * MINUTE} />
        <Timer deadline={NOW + 4 * MINUTE} />
      </TimerDefaultsProvider>
    </Scene>
  ),
};

export const Accessibility: Story = {
  parameters: scenario('accessibility'),
  render: () => (
    <Scene label={'A named timer'} note={'role timer, named Reply due.'}>
      <Timer deadline={NOW + 4 * MINUTE} label="Reply due" warnAt={5 * MINUTE} />
    </Scene>
  ),
};
