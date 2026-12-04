import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

import { SlottedProvider } from '../i18n';
import { Text } from '../typography';
import { Amount } from './amount';
import { AmountDefaultsProvider } from './amount-defaults';
import { REACT_AMOUNT_DOCS, REACT_AMOUNT_TOKENS } from './amount.docs';

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(REACT_AMOUNT_DOCS.amount.scenes, {
    playground: Playground,

    currencies: Currencies,
    sign: Sign,
    accounting: Accounting,
    unit: Unit,
    compact: Compact,
    emphasis: Emphasis,
    tone: Tone,
    column: Column,
    sizes: Sizes,
    locale: Locale,
    content: Content,
    accessibility: Accessibility,
    composition: Composition,
  }) as never;

const meta = {
  title: 'Components/Amount',
  component: Amount,
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Amount',
        description: 'A sum of money in one currency, formatted by the locale in force.',
        framework: 'React',
        ...REACT_AMOUNT_DOCS.amount,
        tokens: REACT_AMOUNT_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
} satisfies Meta<typeof Amount>;

export default meta;
type Story = StoryObj<typeof meta>;

interface SceneProps {
  children: ReactNode;
  label: string;
  note: string;
}

/** One demonstration: its name, what to look at, and a two-column ledger of label and sum. */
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
    value: 3410.25,
    currency: 'USD',
    unit: 'major',
    currencyDisplay: 'symbol',
    signDisplay: 'auto',
    currencySign: 'standard',
    notation: 'standard',
    compactDisplay: 'short',
    goodWhen: 'none',
    emphasis: 'none',
    size: 'inherit',
  },
  parameters: { ...scenario('playground'), controls: { disable: false } },
  render: (args) => (
    <div className="slotted-demo-stage" data-layout="prose">
      <Text>
        Invoice INV-2041 for Ernst Handel comes to <Amount {...args} /> and is due on March 14.
      </Text>
    </div>
  ),
};

export const Currencies: Story = {
  args: { value: 0 },
  parameters: scenario('currencies'),
  render: () => (
    <div className="slotted-demo-grid" data-columns="1">
      <Scene
        label="Five storefronts, one price list"
        note="Each sum takes its minor units from its currency: no cents in yen, three places in dinar, two everywhere else."
      >
        <Text>Brazil</Text>
        <Amount value={189.9} currency="BRL" />
        <Text>United States</Text>
        <Amount value={34.5} currency="USD" />
        <Text>Japan</Text>
        <Amount value={5200} currency="JPY" />
        <Text>Bahrain</Text>
        <Amount value={13.125} currency="BHD" />
        <Text>Germany</Text>
        <Amount value={31.9} currency="EUR" />
      </Scene>
      <Scene
        label="How the currency is written"
        note="symbol, narrowSymbol, code and name, and none for a column whose header already names the currency."
      >
        <Text>symbol</Text>
        <Amount value={1480} currency="CAD" currencyDisplay="symbol" />
        <Text>narrowSymbol</Text>
        <Amount value={1480} currency="CAD" currencyDisplay="narrowSymbol" />
        <Text>code</Text>
        <Amount value={1480} currency="CAD" currencyDisplay="code" />
        <Text>name</Text>
        <Amount value={1480} currency="CAD" currencyDisplay="name" />
        <Text>none</Text>
        <Amount value={1480} currency="CAD" currencyDisplay="none" />
      </Scene>
    </div>
  ),
};

export const Sign: Story = {
  args: { value: 0 },
  parameters: scenario('sign'),
  render: () => (
    <Scene
      label="Every signDisplay"
      note="auto signs a fall only; always signs both; exceptZero leaves nought unsigned; negative signs a fall and never a nought; never draws no sign."
    >
      <Text>auto · −4.35</Text>
      <Amount value={-4.35} currency="USD" signDisplay="auto" />
      <Text>always · −4.35</Text>
      <Amount value={-4.35} currency="USD" signDisplay="always" />
      <Text>exceptZero · −4.35</Text>
      <Amount value={-4.35} currency="USD" signDisplay="exceptZero" />
      <Text>negative · −4.35</Text>
      <Amount value={-4.35} currency="USD" signDisplay="negative" />
      <Text>never · −4.35</Text>
      <Amount value={-4.35} currency="USD" signDisplay="never" />
      <Text>exceptZero · 0</Text>
      <Amount value={0} currency="USD" signDisplay="exceptZero" />
      <Text>always · 120</Text>
      <Amount value={120} currency="USD" signDisplay="always" />
    </Scene>
  ),
};

export const Accounting: Story = {
  args: { value: 0 },
  parameters: scenario('accounting'),
  render: () => (
    <Scene
      label="A balance sheet"
      note="The credit note stands in parentheses, which are its sign: a stylesheet that colours the sign colours both of them."
    >
      <Text>Opening balance</Text>
      <Amount value={18400} currency="USD" currencySign="accounting" />
      <Text>Supplier credit note</Text>
      <Amount value={-2150.75} currency="USD" currencySign="accounting" />
      <Text>Closing balance</Text>
      <Amount value={16249.25} currency="USD" currencySign="accounting" />
    </Scene>
  ),
};

export const Unit: Story = {
  args: { value: 0 },
  parameters: scenario('unit'),
  render: () => (
    <Scene
      label="A ledger stored in minor units"
      note="Integers of the minor unit, as a payment provider sends them. The currency decides the divisor: a hundred for the real, one for the yen."
    >
      <Text>Order SO-10421 · 124000</Text>
      <Amount value={124000} unit="minor" currency="BRL" />
      <Text>Order SO-10422 · 86050</Text>
      <Amount value={86050} unit="minor" currency="BRL" />
      <Text>Tokyo pop-up · 52000</Text>
      <Amount value={52000} unit="minor" currency="JPY" />
    </Scene>
  ),
};

export const Compact: Story = {
  args: { value: 0 },
  parameters: scenario('compact'),
  render: () => (
    <Scene
      label="Revenue by region"
      note="Hover a figure for the whole value; a screen reader reads the whole value in place of the rounding."
    >
      <Text>North America</Text>
      <Amount value={4831220.4} currency="USD" notation="compact" />
      <Text>Europe</Text>
      <Amount value={2290400} currency="USD" notation="compact" />
      <Text>Latin America</Text>
      <Amount value={918735.15} currency="USD" notation="compact" compactDisplay="long" />
      <Text>Group</Text>
      <Amount value={1200000000.0} currency="USD" notation="compact" />
    </Scene>
  ),
};

export const Emphasis: Story = {
  args: { value: 0 },
  parameters: scenario('emphasis'),
  render: () => (
    <Scene
      label="A balance at display size"
      note="The whole units carry the figure; currency and cents sit a step down on the same baseline, in the muted ink."
    >
      <Text>none</Text>
      <Amount value={128406.9} currency="USD" size="xl" />
      <Text>integer</Text>
      <Amount value={128406.9} currency="USD" size="xl" emphasis="integer" />
    </Scene>
  ),
};

export const Tone: Story = {
  args: { value: 0 },
  parameters: scenario('tone'),
  render: () => (
    <Scene
      label="Against last month"
      note="goodWhen is the valence the application states: a rise in revenue is success, a rise in costs is danger, a fall in returns is success."
    >
      <Text>Revenue · up</Text>
      <Amount value={18240} currency="USD" signDisplay="exceptZero" goodWhen="up" />
      <Text>Shipping costs · down</Text>
      <Amount value={3120.4} currency="USD" signDisplay="exceptZero" goodWhen="down" />
      <Text>Returns · down</Text>
      <Amount value={-940} currency="USD" signDisplay="exceptZero" goodWhen="down" />
      <Text>Refunds · none</Text>
      <Amount value={-120} currency="USD" signDisplay="exceptZero" />
      <Text>Fees · up, no change</Text>
      <Amount value={0} currency="USD" signDisplay="exceptZero" goodWhen="up" />
    </Scene>
  ),
};

export const Column: Story = {
  args: { value: 0 },
  parameters: scenario('column'),
  render: () => (
    <Scene
      label="Partner payouts this week"
      note="alignFraction={3}: the yen reserves a separator and three zeros, the euro and the dollar one zero, so every separator stands on one line."
    >
      <Text>PO-3301 · Alfreds Futterkiste</Text>
      <Amount value={12480.5} currency="EUR" currencyDisplay="code" alignFraction={3} />
      <Text>PO-3302 · Tokyo Traders</Text>
      <Amount value={1864000} currency="JPY" currencyDisplay="code" alignFraction={3} />
      <Text>PO-3303 · QUICK-Stop</Text>
      <Amount value={-320.75} currency="USD" currencyDisplay="code" alignFraction={3} />
      <Text>PO-3304 · Gulf Provisions</Text>
      <Amount value={845.125} currency="BHD" currencyDisplay="code" alignFraction={3} />
    </Scene>
  ),
};

export const Sizes: Story = {
  args: { value: 0 },
  parameters: scenario('sizes'),
  render: () => (
    <Scene
      label="The steps of the type scale"
      note="sm and md for a dense row, lg for a card, xl for the balance at the top of a screen; lg and xl take the semibold weight."
    >
      <Text>sm</Text>
      <Amount value={2099.32} currency="USD" size="sm" />
      <Text>md</Text>
      <Amount value={2099.32} currency="USD" size="md" />
      <Text>lg</Text>
      <Amount value={2099.32} currency="USD" size="lg" />
      <Text>xl</Text>
      <Amount value={2099.32} currency="USD" size="xl" />
    </Scene>
  ),
};

export const Locale: Story = {
  args: { value: 0 },
  parameters: scenario('locale'),
  render: () => (
    <Scene
      label="One order total in four storefronts"
      note="The locale decides the separators, the side of the currency and the digits; the sum is isolated, so the Arabic row reorders nothing around it."
    >
      <Text>en-US</Text>
      <SlottedProvider locale="en-US">
        <Amount value={-1234.5} currency="USD" />
      </SlottedProvider>
      <Text>pt-BR</Text>
      <SlottedProvider locale="pt-BR">
        <Amount value={-1234.5} currency="BRL" />
      </SlottedProvider>
      <Text>de-DE</Text>
      <SlottedProvider locale="de-DE">
        <Amount value={-1234.5} currency="EUR" />
      </SlottedProvider>
      <Text>ar-EG</Text>
      <SlottedProvider locale="ar-EG">
        <Amount value={-1234.5} currency="EGP" />
      </SlottedProvider>
      <Text>ja-JP</Text>
      <SlottedProvider locale="ja-JP">
        <Amount value={-1234.5} currency="JPY" />
      </SlottedProvider>
    </Scene>
  ),
};

export const Content: Story = {
  args: { value: 0 },
  parameters: scenario('content'),
  render: () => (
    <Scene
      label="Values the application chose"
      note="Fifteen digits stay on one line, four fraction digits override the currency for a unit price, and a missing value draws the placeholder."
    >
      <Text>Group consolidated revenue</Text>
      <Amount value={987654321012.34} currency="USD" />
      <Text>Unit price of a fastener</Text>
      <Amount value={0.0042} currency="USD" fractionDigits={4} />
      <Text>Refund not yet issued</Text>
      <Amount value={null} currency="USD" placeholder="—" />
      <Text>Rounds to nought</Text>
      <Amount value={-0.001} currency="USD" />
    </Scene>
  ),
};

export const Accessibility: Story = {
  args: { value: 0 },
  parameters: scenario('accessibility'),
  render: () => (
    <Scene
      label="What each of these announces"
      note="The compact figure is read as $1,234,567.89; the padded yen is read without its reserved zeros; the negative keeps its sign in forced colors."
    >
      <Text>Compact</Text>
      <Amount value={1234567.89} currency="USD" notation="compact" />
      <Text>Padded yen</Text>
      <Amount value={1480} currency="JPY" alignFraction={2} />
      <Text>Debit, toned</Text>
      <Amount value={-42.1} currency="USD" goodWhen="up" />
    </Scene>
  ),
};

export const Composition: Story = {
  args: { value: 0 },
  parameters: scenario('composition'),
  render: () => (
    <AmountDefaultsProvider currency="BRL" unit="minor" emphasis="integer">
      <Scene
        label="One decision for the application"
        note="The provider states BRL cents and integer emphasis once; the total states only its size, and a sum that names USD still wins."
      >
        <Text>Subtotal</Text>
        <Amount value={124000} />
        <Text>Freight</Text>
        <Amount value={3890} />
        <Text>Total</Text>
        <Amount value={127890} size="lg" />
        <Text>Card fee, charged in dollars</Text>
        <Amount value={-4.35} currency="USD" unit="major" />
      </Scene>
    </AmountDefaultsProvider>
  ),
};
