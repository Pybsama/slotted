import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '../button';
import {
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerPanel,
  DrawerTitle,
  DrawerTrigger,
} from '../drawer';
import { Inline } from '../inline';
import { ScrollWheel } from './scroll-wheel';
import { ScrollWheelColumn } from './scroll-wheel-column';
import { ScrollWheelSeparator } from './scroll-wheel-separator';
import { REACT_SCROLL_WHEEL_DOCS, REACT_SCROLL_WHEEL_TOKENS } from './scroll-wheel.docs';

const pad = (value: number) => String(value).padStart(2, '0');
const numbers = (length: number, label: (at: number) => string) =>
  Array.from({ length }, (_, at) => ({ label: label(at), value: label(at) }));

const HOURS = numbers(24, pad);
const MINUTES = numbers(60, pad);
const HOURS_12 = numbers(12, (at) => String(at + 1));
const FIVES = numbers(12, (at) => pad(at * 5));
const PERIODS = [
  { label: 'AM', value: 'am' },
  { label: 'PM', value: 'pm' },
];
const MONTHS = Array.from({ length: 12 }, (_, at) => ({
  label: new Intl.DateTimeFormat('en-US', { month: 'long' }).format(new Date(2026, at, 1)),
  value: String(at + 1),
}));
const FEBRUARY = Array.from({ length: 31 }, (_, at) => ({
  disabled: at >= 28,
  label: String(at + 1),
  value: String(at + 1),
}));
const YEARS = numbers(11, (at) => String(2020 + at));
const BOOKED = new Set(['09:30', '10:30', '11:00']);
const SLOTS = numbers(
  12,
  (at) => `${pad(8 + Math.floor(at / 2))}:${at % 2 === 0 ? '00' : '30'}`,
).map((slot) => ({ ...slot, disabled: BOOKED.has(slot.value) }));

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(REACT_SCROLL_WHEEL_DOCS.scrollWheel.scenes, {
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

const meta = {
  title: 'Components/ScrollWheel',
  component: ScrollWheel,
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'ScrollWheel',
        description: 'Columns that scroll and snap to the chosen option.',
        framework: 'React',
        ...REACT_SCROLL_WHEEL_DOCS.scrollWheel,
        tokens: REACT_SCROLL_WHEEL_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
} satisfies Meta<typeof ScrollWheel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Hours and looping minutes: the wheel most scenes start from. */
function TimeWheel() {
  return (
    <>
      <ScrollWheelColumn aria-label="Hour" defaultValue="09" options={HOURS} />
      <ScrollWheelSeparator>:</ScrollWheelSeparator>
      <ScrollWheelColumn aria-label="Minute" defaultValue="41" loop options={MINUTES} />
    </>
  );
}

export const Playground: Story = {
  args: { size: 'md', rows: 5, perspective: false, disabled: false },
  parameters: { ...scenario('playground'), controls: { disable: false } },
  render: (args) => (
    <ScrollWheel {...args} aria-label="Departure time">
      <TimeWheel />
    </ScrollWheel>
  ),
};

export const Time24: Story = {
  parameters: scenario('time-24'),
  render: () => (
    <ScrollWheel aria-label="Departure time">
      <TimeWheel />
    </ScrollWheel>
  ),
};

export const Time12: Story = {
  parameters: scenario('time-12'),
  render: () => (
    <ScrollWheel aria-label="Pickup time">
      <ScrollWheelColumn aria-label="Hour" defaultValue="4" loop options={HOURS_12} />
      <ScrollWheelSeparator>:</ScrollWheelSeparator>
      <ScrollWheelColumn aria-label="Minute" defaultValue="30" loop options={FIVES} />
      <ScrollWheelColumn aria-label="Period" defaultValue="pm" options={PERIODS} />
    </ScrollWheel>
  ),
};

export const DateWheel: Story = {
  parameters: scenario('date'),
  render: () => (
    <ScrollWheel aria-label="Invoice date">
      <ScrollWheelColumn aria-label="Month" defaultValue="2" loop options={MONTHS} />
      <ScrollWheelColumn aria-label="Day" defaultValue="28" loop options={FEBRUARY} />
      <ScrollWheelColumn aria-label="Year" defaultValue="2026" options={YEARS} />
    </ScrollWheel>
  ),
};

export const DisabledOptions: Story = {
  parameters: scenario('disabled-options'),
  render: () => (
    <ScrollWheel aria-label="Dock appointment">
      <ScrollWheelColumn aria-label="Dock 3 slot" defaultValue="10:00" options={SLOTS} />
    </ScrollWheel>
  ),
};

export const Perspective: Story = {
  parameters: scenario('perspective'),
  render: () => (
    <ScrollWheel aria-label="Alarm" perspective size="lg">
      <TimeWheel />
    </ScrollWheel>
  ),
};

export const Sizes: Story = {
  parameters: scenario('sizes'),
  render: () => (
    <Inline align="center" gap={6}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <ScrollWheel key={size} aria-label={size} size={size}>
          <ScrollWheelColumn aria-label="Hour" defaultValue="09" options={HOURS} />
        </ScrollWheel>
      ))}
    </Inline>
  ),
};

export const InASheet: Story = {
  parameters: scenario('in-a-sheet'),
  render: () => <SheetScene />,
};

export const ReducedMotion: Story = {
  parameters: scenario('reduced-motion'),
  render: () => (
    <ScrollWheel aria-label="Departure time">
      <TimeWheel />
    </ScrollWheel>
  ),
};

export const Keyboard: Story = {
  parameters: scenario('keyboard'),
  render: () => (
    <ScrollWheel aria-label="Departure time">
      <TimeWheel />
    </ScrollWheel>
  ),
};

function SheetScene() {
  const [open, setOpen] = useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen} side="bottom">
      <DrawerTrigger
        render={(props) => (
          <Button {...props} size="sm" tone="secondary" variant="outline">
            Change reminder
          </Button>
        )}
      />
      <DrawerPanel>
        <DrawerHeader>
          <DrawerTitle>Remind me at</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <Inline justify="center">
            <ScrollWheel aria-label="Reminder time" size="lg">
              <ScrollWheelColumn aria-label="Hour" defaultValue="14" loop options={HOURS} />
              <ScrollWheelSeparator>:</ScrollWheelSeparator>
              <ScrollWheelColumn aria-label="Minute" defaultValue="00" loop options={FIVES} />
            </ScrollWheel>
          </Inline>
        </DrawerBody>
      </DrawerPanel>
    </Drawer>
  );
}
