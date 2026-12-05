import { Component } from '@angular/core';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { provideSlotted } from '@slotted/angular/i18n';
import { PT_BR } from '@slotted/core/i18n/pt-BR';
import type { TimerFormat } from '@slotted/core/timer';

import { SlTimer } from './timer';
import { provideTimerDefaults } from './timer-defaults';
import { SlTimerRing } from './timer-ring';
import { ANGULAR_TIMER_DOCS, ANGULAR_TIMER_TOKENS } from './timer.docs';

const MINUTE = 60_000;
const NOW = Date.now();
const PROPS = { now: NOW, minute: MINUTE };

interface TimerStoryArgs {
  format: TimerFormat;
}

/** Portuguese words, for the scene that sets two locales side by side. */
@Component({
  selector: 'sb-timer-in-portuguese',
  imports: [SlTimer],
  providers: [provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } })],
  template: `<span slTimer lang="pt-BR" [deadline]="deadline" format="words"></span>`,
})
class TimerInPortuguese {
  protected readonly deadline = NOW + 252_000;
}

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(ANGULAR_TIMER_DOCS.timer.scenes, {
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

const meta: Meta<TimerStoryArgs> = {
  title: 'Components/Timer',
  component: SlTimer,
  decorators: [moduleMetadata({ imports: [SlTimer, SlTimerRing, TimerInPortuguese] })],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Timer',
        description: 'A countdown to a deadline, or a stopwatch.',
        framework: 'Angular',
        ...ANGULAR_TIMER_DOCS.timer,
        tokens: ANGULAR_TIMER_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
};

export default meta;
type Story = StoryObj<TimerStoryArgs>;

/** One demonstration: its name, what to look at, and the timers in a column. */
const scene = (label: string, note: string, body: string) => `
  <section class="slotted-demo-scene">
    <header class="slotted-demo-scene__header">
      <span class="slotted-demo-scene__label">${label}</span>
      <span class="slotted-demo-scene__note">${note}</span>
    </header>
    <div class="slotted-demo-stage" data-align="start" data-layout="stack">${body}</div>
  </section>`;

export const Playground: Story = {
  args: { format: 'digital' },
  argTypes: { format: { control: 'inline-radio', options: ['digital', 'words'] } },
  parameters: { ...scenario('playground'), controls: { disable: false } },
  render: (args) => ({
    props: { ...args, ...PROPS },
    template: `
      <div class="slotted-demo-stage" data-layout="prose">
        <p>First reply due in <span slTimer [deadline]="now + 74 * minute" [format]="format" label="First reply due" [warnAt]="30 * minute" [dangerAt]="10 * minute"></span></p>
      </div>`,
  }),
};

export const Sla: Story = {
  parameters: scenario('sla'),
  render: () => ({
    props: PROPS,
    template: scene(
      'Three tickets',
      'Neutral, warning and danger by what is left.',
      `<span slTimer [deadline]="now + 74 * minute" [warnAt]="30 * minute" [dangerAt]="10 * minute"></span><span slTimer [deadline]="now + 22 * minute" [warnAt]="30 * minute" [dangerAt]="10 * minute"></span><span slTimer [deadline]="now + 6 * minute" [warnAt]="30 * minute" [dangerAt]="10 * minute"></span>`,
    ),
  }),
};

export const Otp: Story = {
  parameters: scenario('otp'),
  render: () => ({
    props: PROPS,
    template: scene(
      'A one-minute code',
      'The demo below ends after a minute.',
      `<span slTimer [deadline]="now + minute" label="New code available in"></span>`,
    ),
  }),
};

export const Stopwatch: Story = {
  parameters: scenario('stopwatch'),
  render: () => ({
    props: PROPS,
    template: scene(
      'Handling time',
      'Counts up from zero.',
      `<span slTimer label="Handling time" [warnAt]="5 * minute"></span>`,
    ),
  }),
};

export const Paused: Story = {
  parameters: scenario('paused'),
  render: () => ({
    props: PROPS,
    template: scene(
      'A wave on hold',
      'Paused at 25 minutes; the value breathes.',
      `<span slTimer [duration]="25 * minute" [running]="false" label="Wave 12 closes in"></span>`,
    ),
  }),
};

export const Overdue: Story = {
  parameters: scenario('overdue'),
  render: () => ({
    props: PROPS,
    template: scene(
      'Carrier pickup',
      'Twelve minutes late, in digits and words.',
      `<span slTimer [deadline]="now - 12 * minute" label="Carrier pickup"></span><span slTimer [deadline]="now - 12 * minute" format="words" label="Carrier pickup"></span>`,
    ),
  }),
};

export const Background: Story = {
  parameters: scenario('background'),
  render: () => ({
    props: PROPS,
    template: scene(
      'Inventory count',
      'Leave the tab and come back.',
      `<span slTimer [deadline]="now + 10 * minute" label="Count locks in"></span>`,
    ),
  }),
};

export const Ring: Story = {
  parameters: scenario('ring'),
  render: () => ({
    props: PROPS,
    template: scene(
      'Approve within',
      'The ring drains with the minute.',
      `<span slTimer [deadline]="now + minute" [from]="now" label="Approve within"><span slTimerRing></span></span>`,
    ),
  }),
};

export const Locale: Story = {
  parameters: scenario('locale'),
  render: () => ({
    props: PROPS,
    template: scene(
      'Two locales',
      'English, then Portuguese words.',
      `<span slTimer [deadline]="now + 252000" format="words"></span><sb-timer-in-portuguese></sb-timer-in-portuguese>`,
    ),
  }),
};

export const Composition: Story = {
  decorators: [moduleMetadata({ providers: [provideTimerDefaults({ format: 'words' })] })],
  parameters: scenario('composition'),
  render: () => ({
    props: PROPS,
    template: scene(
      'A queue in words',
      'Every timer written in words, once.',
      `<span slTimer [deadline]="now + 95 * minute"></span><span slTimer [deadline]="now + 4 * minute"></span>`,
    ),
  }),
};

export const Accessibility: Story = {
  parameters: scenario('accessibility'),
  render: () => ({
    props: PROPS,
    template: scene(
      'A named timer',
      'role timer, named Reply due.',
      `<span slTimer [deadline]="now + 4 * minute" label="Reply due" [warnAt]="5 * minute"></span>`,
    ),
  }),
};
