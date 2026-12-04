import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

import { SlottedProvider } from '../i18n';
import { Text } from '../typography';
import { RollingNumber } from './rolling-number';
import { RollingNumberDefaultsProvider } from './rolling-number-defaults';
import { REACT_ROLLING_NUMBER_DOCS, REACT_ROLLING_NUMBER_TOKENS } from './rolling-number.docs';

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(REACT_ROLLING_NUMBER_DOCS.rollingNumber.scenes, {
    playground: Playground,
    kpi: Kpi,
    magnitude: Magnitude,
    negative: Negative,
    currency: Currency,
    decimal: Decimal,
    trend: Trend,
    interrupt: Interrupt,
    reduced: Reduced,
    locale: Locale,
    accessibility: Accessibility,
    composition: Composition,
  }) as never;

const meta = {
  title: 'Components/RollingNumber',
  component: RollingNumber,
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'RollingNumber',
        description: 'A number whose changed digits roll to the new value.',
        framework: 'React',
        ...REACT_ROLLING_NUMBER_DOCS.rollingNumber,
        tokens: REACT_ROLLING_NUMBER_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
} satisfies Meta<typeof RollingNumber>;

export default meta;
type Story = StoryObj<typeof meta>;

interface SceneProps {
  children: ReactNode;
  label: string;
  note: string;
}

/** One demonstration: its name, what to look at, and a two-column list of label and number. */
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
  args: { value: 1284, trend: 'auto', animated: true },
  parameters: { ...scenario('playground'), controls: { disable: false } },
  render: (args) => (
    <div className="slotted-demo-stage" data-layout="prose">
      <Text>
        Orders today: <RollingNumber {...args} />
      </Text>
    </div>
  ),
};

export const Kpi: Story = {
  args: { value: 0 },
  parameters: scenario('kpi'),
  render: () => (
    <Scene
      label={'Units picked this shift'}
      note={
        'A feed reports every two seconds; change the value in the playground to see a report roll.'
      }
    >
      <Text>Units picked</Text>
      <RollingNumber value={4812} />
      <Text>Reports received</Text>
      <RollingNumber value={12} />
    </Scene>
  ),
};

export const Magnitude: Story = {
  args: { value: 0 },
  parameters: scenario('magnitude'),
  render: () => (
    <Scene
      label={'From one place to five'}
      note={'The new places of 10,000 roll up from 0; the ones keep their column.'}
    >
      <Text>Before</Text>
      <RollingNumber value={9} />
      <Text>After</Text>
      <RollingNumber value={10000} />
    </Scene>
  ),
};

export const Negative: Story = {
  args: { value: 0 },
  parameters: scenario('negative'),
  render: () => (
    <Scene
      label={'Net stock change'}
      note={'signDisplay="exceptZero" writes a plus and a minus sign, U+2212.'}
    >
      <Text>Reno</Text>
      <RollingNumber value={12} format={{ signDisplay: 'exceptZero' }} />
      <Text>Columbus</Text>
      <RollingNumber value={-13} format={{ signDisplay: 'exceptZero' }} />
    </Scene>
  ),
};

export const Currency: Story = {
  args: { value: 0 },
  parameters: scenario('currency'),
  render: () => (
    <Scene
      label={'Revenue today'}
      note={'The dollar sign and the comma are symbols that do not roll.'}
    >
      <Text>Revenue</Text>
      <RollingNumber
        value={184200}
        format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
      />
    </Scene>
  ),
};

export const Decimal: Story = {
  args: { value: 0 },
  parameters: scenario('decimal'),
  render: () => (
    <Scene
      label={'Weights and rates'}
      note={'Tenths and hundredths each have a column; kg and % do not roll.'}
    >
      <Text>Average parcel weight</Text>
      <RollingNumber
        value={12.48}
        format={{ style: 'unit', unit: 'kilogram', minimumFractionDigits: 2 }}
      />
      <Text>On-time rate</Text>
      <RollingNumber value={0.974} format={{ style: 'percent', minimumFractionDigits: 1 }} />
    </Scene>
  ),
};

export const Trend: Story = {
  args: { value: 0 },
  parameters: scenario('trend'),
  render: () => (
    <Scene
      label={'Three directions'}
      note={'auto follows the sign of the change; up and down roll one way whatever the change.'}
    >
      <Text>auto</Text>
      <RollingNumber value={128} />
      <Text>up</Text>
      <RollingNumber value={128} trend="up" />
      <Text>down</Text>
      <RollingNumber value={128} trend="down" />
    </Scene>
  ),
};

export const Interrupt: Story = {
  args: { value: 0 },
  parameters: scenario('interrupt'),
  render: () => (
    <Scene
      label={'Parcels scanned'}
      note={
        'Change the value twice in the playground before a roll ends: the second roll starts where the first stands.'
      }
    >
      <Text>Scanned</Text>
      <RollingNumber value={41} />
    </Scene>
  ),
};

export const Reduced: Story = {
  args: { value: 0 },
  parameters: scenario('reduced'),
  render: () => (
    <Scene
      label={'Without motion'}
      note={
        'animated={false} replaces the digits in one step, as every number does under reduced motion.'
      }
    >
      <Text>Rolling</Text>
      <RollingNumber value={320} />
      <Text>Replaced</Text>
      <RollingNumber value={320} animated={false} />
    </Scene>
  ),
};

export const Locale: Story = {
  args: { value: 0 },
  parameters: scenario('locale'),
  render: () => (
    <Scene
      label={'One sum in four languages'}
      note={'The digits that roll are the locale’s; ar-EG rolls Arabic-Indic digits.'}
    >
      <Text>en-US</Text>
      <SlottedProvider locale="en-US">
        <RollingNumber value={1480.5} format={{ style: 'currency', currency: 'EUR' }} />
      </SlottedProvider>
      <Text>pt-BR</Text>
      <SlottedProvider locale="pt-BR">
        <RollingNumber value={1480.5} format={{ style: 'currency', currency: 'EUR' }} />
      </SlottedProvider>
      <Text>de-DE</Text>
      <SlottedProvider locale="de-DE">
        <RollingNumber value={1480.5} format={{ style: 'currency', currency: 'EUR' }} />
      </SlottedProvider>
      <Text>ar-EG</Text>
      <SlottedProvider locale="ar-EG">
        <RollingNumber value={1480.5} format={{ style: 'currency', currency: 'EUR' }} />
      </SlottedProvider>
    </Scene>
  ),
};

export const Accessibility: Story = {
  args: { value: 0 },
  parameters: scenario('accessibility'),
  render: () => (
    <Scene
      label={'What each of these announces'}
      note={'A reader hears "1,285" and "$184,200", never the digits of the strips.'}
    >
      <Text>Orders</Text>
      <RollingNumber value={1285} />
      <Text>Revenue</Text>
      <RollingNumber
        value={184200}
        format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
      />
    </Scene>
  ),
};

export const Composition: Story = {
  args: { value: 0 },
  parameters: scenario('composition'),
  render: () => (
    <RollingNumberDefaultsProvider
      format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
      trend="up"
    >
      <Scene
        label={'The finance board'}
        note={'The provider writes euros and rolls up; the margin states its own format.'}
      >
        <Text>Booked revenue</Text>
        <RollingNumber value={412000} />
        <Text>Open receivables</Text>
        <RollingNumber value={96300} />
        <Text>Gross margin</Text>
        <RollingNumber value={0.412} format={{ style: 'percent', minimumFractionDigits: 1 }} />
      </Scene>
    </RollingNumberDefaultsProvider>
  ),
};
