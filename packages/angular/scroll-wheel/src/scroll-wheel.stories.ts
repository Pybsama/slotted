import { Component, signal } from '@angular/core';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { SlButton } from '@slotted/angular/button';
import {
  SlDrawer,
  SlDrawerBody,
  SlDrawerHeader,
  SlDrawerTitle,
  SlDrawerTrigger,
} from '@slotted/angular/drawer';
import { SlInline } from '@slotted/angular/inline';

import { SlScrollWheel } from './scroll-wheel';
import type { ScrollWheelSize } from './scroll-wheel';
import { SlScrollWheelColumn } from './scroll-wheel-column';
import { SlScrollWheelSeparator } from './scroll-wheel-separator';
import { ANGULAR_SCROLL_WHEEL_DOCS, ANGULAR_SCROLL_WHEEL_TOKENS } from './scroll-wheel.docs';

const pad = (value: number) => String(value).padStart(2, '0');
const numbers = (length: number, label: (at: number) => string) =>
  Array.from({ length }, (_, at) => ({ label: label(at), value: label(at) }));
const BOOKED = new Set(['09:30', '10:30', '11:00']);

const DATA = {
  hours: numbers(24, pad),
  minutes: numbers(60, pad),
  hours12: numbers(12, (at) => String(at + 1)),
  fives: numbers(12, (at) => pad(at * 5)),
  periods: [
    { label: 'AM', value: 'am' },
    { label: 'PM', value: 'pm' },
  ],
  months: Array.from({ length: 12 }, (_, at) => ({
    label: new Intl.DateTimeFormat('en-US', { month: 'long' }).format(new Date(2026, at, 1)),
    value: String(at + 1),
  })),
  february: Array.from({ length: 31 }, (_, at) => ({
    disabled: at >= 28,
    label: String(at + 1),
    value: String(at + 1),
  })),
  years: numbers(11, (at) => String(2020 + at)),
  slots: numbers(12, (at) => `${pad(8 + Math.floor(at / 2))}:${at % 2 === 0 ? '00' : '30'}`).map(
    (slot) => ({ ...slot, disabled: BOOKED.has(slot.value) }),
  ),
};

/** Hours and looping minutes: the wheel most scenes start from. */
const TIME = `
  <div slScrollWheelColumn aria-label="Hour" defaultValue="09" [options]="hours"></div>
  <span slScrollWheelSeparator>:</span>
  <div slScrollWheelColumn aria-label="Minute" defaultValue="41" loop [options]="minutes"></div>`;

/** A reminder chosen in a bottom sheet. */
@Component({
  selector: 'sb-scroll-wheel-sheet',
  imports: [
    SlButton,
    SlDrawer,
    SlDrawerBody,
    SlDrawerHeader,
    SlDrawerTitle,
    SlDrawerTrigger,
    SlInline,
    SlScrollWheel,
    SlScrollWheelColumn,
    SlScrollWheelSeparator,
  ],
  template: `
    <button slButton size="sm" tone="secondary" variant="outline" [slDrawerTrigger]="drawer">
      Change reminder
    </button>
    <sl-drawer #drawer="slDrawer" side="bottom" [open]="open()" (openChange)="open.set($event)">
      <header slDrawerHeader><h2 slDrawerTitle>Remind me at</h2></header>
      <div slDrawerBody>
        <div slInline justify="center">
          <div slScrollWheel aria-label="Reminder time" size="lg">
            <div
              slScrollWheelColumn
              aria-label="Hour"
              defaultValue="14"
              loop
              [options]="hours"
            ></div>
            <span slScrollWheelSeparator>:</span>
            <div
              slScrollWheelColumn
              aria-label="Minute"
              defaultValue="00"
              loop
              [options]="fives"
            ></div>
          </div>
        </div>
      </div>
    </sl-drawer>
  `,
})
class ScrollWheelSheet {
  protected readonly open = signal(false);
  protected readonly hours = DATA.hours;
  protected readonly fives = DATA.fives;
}

interface ScrollWheelStoryArgs {
  size: ScrollWheelSize;
  rows: number;
  perspective: boolean;
  disabled: boolean;
}

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(ANGULAR_SCROLL_WHEEL_DOCS.scrollWheel.scenes, {
    playground: Playground,
    'time-24': Time24,
    'time-12': Time12,
    date: DateWheel,
    'disabled-options': DisabledOptions,
    perspective: Perspective,
    sizes: Sizes,
    'in-a-sheet': InASheet,
    'reduced-motion': ReducedMotion,
    keyboard: Keyboard,
  }) as never;

const meta: Meta<ScrollWheelStoryArgs> = {
  title: 'Components/ScrollWheel',
  component: SlScrollWheel,
  decorators: [
    moduleMetadata({
      imports: [
        ScrollWheelSheet,
        SlInline,
        SlScrollWheel,
        SlScrollWheelColumn,
        SlScrollWheelSeparator,
      ],
    }),
  ],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'ScrollWheel',
        description: 'Columns that scroll and snap to the chosen option.',
        framework: 'Angular',
        ...ANGULAR_SCROLL_WHEEL_DOCS.scrollWheel,
        tokens: ANGULAR_SCROLL_WHEEL_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
};

export default meta;
type Story = StoryObj<ScrollWheelStoryArgs>;

const wheel = (attributes: string, columns: string = TIME) => ({
  props: DATA,
  template: `<div slScrollWheel ${attributes}>${columns}</div>`,
});

export const Playground: Story = {
  args: { size: 'md', rows: 5, perspective: false, disabled: false },
  parameters: { ...scenario('playground'), controls: { disable: false } },
  render: (args) => ({
    props: { ...DATA, ...args },
    template: `<div slScrollWheel aria-label="Departure time" [size]="size" [rows]="rows"
      [perspective]="perspective" [disabled]="disabled">${TIME}</div>`,
  }),
};

export const Time24: Story = {
  parameters: scenario('time-24'),
  render: () => wheel('aria-label="Departure time"'),
};

export const Time12: Story = {
  parameters: scenario('time-12'),
  render: () =>
    wheel(
      'aria-label="Pickup time"',
      `
      <div slScrollWheelColumn aria-label="Hour" defaultValue="4" loop [options]="hours12"></div>
      <span slScrollWheelSeparator>:</span>
      <div slScrollWheelColumn aria-label="Minute" defaultValue="30" loop [options]="fives"></div>
      <div slScrollWheelColumn aria-label="Period" defaultValue="pm" [options]="periods"></div>`,
    ),
};

export const DateWheel: Story = {
  parameters: scenario('date'),
  render: () =>
    wheel(
      'aria-label="Invoice date"',
      `
      <div slScrollWheelColumn aria-label="Month" defaultValue="2" loop [options]="months"></div>
      <div slScrollWheelColumn aria-label="Day" defaultValue="28" loop [options]="february"></div>
      <div slScrollWheelColumn aria-label="Year" defaultValue="2026" [options]="years"></div>`,
    ),
};

export const DisabledOptions: Story = {
  parameters: scenario('disabled-options'),
  render: () =>
    wheel(
      'aria-label="Dock appointment"',
      `<div slScrollWheelColumn aria-label="Dock 3 slot" defaultValue="10:00" [options]="slots"></div>`,
    ),
};

export const Perspective: Story = {
  parameters: scenario('perspective'),
  render: () => wheel('aria-label="Alarm" perspective size="lg"'),
};

export const Sizes: Story = {
  parameters: scenario('sizes'),
  render: () => ({
    props: DATA,
    template: `
      <div slInline align="center" [gap]="6">
        @for (size of ['sm', 'md', 'lg']; track size) {
          <div slScrollWheel [attr.aria-label]="size" [size]="$any(size)">
            <div slScrollWheelColumn aria-label="Hour" defaultValue="09" [options]="hours"></div>
          </div>
        }
      </div>`,
  }),
};

export const InASheet: Story = {
  parameters: scenario('in-a-sheet'),
  render: () => ({ template: `<sb-scroll-wheel-sheet></sb-scroll-wheel-sheet>` }),
};

export const ReducedMotion: Story = {
  parameters: scenario('reduced-motion'),
  render: () => wheel('aria-label="Departure time"'),
};

export const Keyboard: Story = {
  parameters: scenario('keyboard'),
  render: () => wheel('aria-label="Departure time"'),
};
