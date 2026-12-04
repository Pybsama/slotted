import { Component, inject, input } from '@angular/core';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { provideSlotted } from '@slotted/angular/i18n';
import { SlText } from '@slotted/angular/typography';

import { SlAmount } from './amount';
import { provideAmountDefaults } from './amount-defaults';
import type {
  AmountCompactDisplay,
  AmountCurrencySign,
  AmountEmphasis,
  AmountGoodWhen,
  AmountNotation,
  AmountSignDisplay,
  AmountSize,
} from './amount-defaults';
import { ANGULAR_AMOUNT_DOCS, ANGULAR_AMOUNT_TOKENS } from './amount.docs';

interface AmountStoryArgs {
  value: number;
  currency: string;
  currencySign: AmountCurrencySign;
  signDisplay: AmountSignDisplay;
  notation: AmountNotation;
  compactDisplay: AmountCompactDisplay;
  goodWhen: AmountGoodWhen;
  emphasis: AmountEmphasis;
  size: AmountSize;
}

/** A sum formatted in the locale it is given, for the scene that sets four side by side. */
@Component({
  selector: 'sb-amount-in-locale',
  imports: [SlAmount],
  providers: [provideSlotted(() => ({ locale: inject(AmountInLocale).locale }))],
  template: `<data
    slAmount
    [value]="value()"
    [currency]="currency()"
    [attr.lang]="locale()"
  ></data>`,
})
class AmountInLocale {
  readonly locale = input.required<string>();
  readonly value = input.required<number>();
  readonly currency = input.required<string>();
}

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(ANGULAR_AMOUNT_DOCS.amount.scenes, {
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

const meta: Meta<AmountStoryArgs> = {
  title: 'Components/Amount',
  component: SlAmount,
  decorators: [moduleMetadata({ imports: [AmountInLocale, SlAmount, SlText] })],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Amount',
        description: 'A sum of money in one currency, formatted by the locale in force.',
        framework: 'Angular',
        ...ANGULAR_AMOUNT_DOCS.amount,
        tokens: ANGULAR_AMOUNT_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
};

export default meta;
type Story = StoryObj<AmountStoryArgs>;

/** One demonstration: its name, what to look at, and a two-column ledger of label and sum. */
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
    value: 3410.25,
    currency: 'USD',
    currencySign: 'standard',
    signDisplay: 'auto',
    notation: 'standard',
    compactDisplay: 'short',
    goodWhen: 'none',
    emphasis: 'none',
    size: 'inherit',
  },
  parameters: { ...scenario('playground'), controls: { disable: false } },
  render: (args) => ({
    props: args,
    template: `
      <div class="slotted-demo-stage" data-layout="prose">
        <p slText>Invoice INV-2041 for Ernst Handel comes to <data slAmount [value]="value" [currency]="currency" [currencySign]="currencySign" [signDisplay]="signDisplay" [notation]="notation" [compactDisplay]="compactDisplay" [goodWhen]="goodWhen" [emphasis]="emphasis" [size]="size"></data> and is due on March 14.</p>
      </div>`,
  }),
};

export const Currencies: Story = {
  parameters: scenario('currencies'),
  render: () => ({
    template:
      `<div class="slotted-demo-grid" data-columns="1">` +
      scene(
        'Five storefronts, one price list',
        'Each sum takes its minor units from its currency: no cents in yen, three places in dinar, two everywhere else.',
        `<span slText>Brazil</span><data slAmount [value]="189.9" currency="BRL"></data><span slText>United States</span><data slAmount [value]="34.5" currency="USD"></data><span slText>Japan</span><data slAmount [value]="5200" currency="JPY"></data><span slText>Bahrain</span><data slAmount [value]="13.125" currency="BHD"></data><span slText>Germany</span><data slAmount [value]="31.9" currency="EUR"></data>`,
      ) +
      scene(
        'How the currency is written',
        'symbol, narrowSymbol, code and name, and none for a column whose header already names the currency.',
        `<span slText>symbol</span><data slAmount [value]="1480" currency="CAD" currencyDisplay="symbol"></data><span slText>narrowSymbol</span><data slAmount [value]="1480" currency="CAD" currencyDisplay="narrowSymbol"></data><span slText>code</span><data slAmount [value]="1480" currency="CAD" currencyDisplay="code"></data><span slText>name</span><data slAmount [value]="1480" currency="CAD" currencyDisplay="name"></data><span slText>none</span><data slAmount [value]="1480" currency="CAD" currencyDisplay="none"></data>`,
      ) +
      `</div>`,
  }),
};

export const Sign: Story = {
  parameters: scenario('sign'),
  render: () => ({
    template: scene(
      'Every signDisplay',
      'auto signs a fall only; always signs both; exceptZero leaves nought unsigned; negative signs a fall and never a nought; never draws no sign.',
      `<span slText>auto · −4.35</span><data slAmount [value]="-4.35" currency="USD" signDisplay="auto"></data><span slText>always · −4.35</span><data slAmount [value]="-4.35" currency="USD" signDisplay="always"></data><span slText>exceptZero · −4.35</span><data slAmount [value]="-4.35" currency="USD" signDisplay="exceptZero"></data><span slText>negative · −4.35</span><data slAmount [value]="-4.35" currency="USD" signDisplay="negative"></data><span slText>never · −4.35</span><data slAmount [value]="-4.35" currency="USD" signDisplay="never"></data><span slText>exceptZero · 0</span><data slAmount [value]="0" currency="USD" signDisplay="exceptZero"></data><span slText>always · 120</span><data slAmount [value]="120" currency="USD" signDisplay="always"></data>`,
    ),
  }),
};

export const Accounting: Story = {
  parameters: scenario('accounting'),
  render: () => ({
    template: scene(
      'A balance sheet',
      'The credit note stands in parentheses, which are its sign: a stylesheet that colours the sign colours both of them.',
      `<span slText>Opening balance</span><data slAmount [value]="18400" currency="USD" currencySign="accounting"></data><span slText>Supplier credit note</span><data slAmount [value]="-2150.75" currency="USD" currencySign="accounting"></data><span slText>Closing balance</span><data slAmount [value]="16249.25" currency="USD" currencySign="accounting"></data>`,
    ),
  }),
};

export const Unit: Story = {
  parameters: scenario('unit'),
  render: () => ({
    template: scene(
      'A ledger stored in minor units',
      'Integers of the minor unit, as a payment provider sends them. The currency decides the divisor: a hundred for the real, one for the yen.',
      `<span slText>Order SO-10421 · 124000</span><data slAmount [value]="124000" unit="minor" currency="BRL"></data><span slText>Order SO-10422 · 86050</span><data slAmount [value]="86050" unit="minor" currency="BRL"></data><span slText>Tokyo pop-up · 52000</span><data slAmount [value]="52000" unit="minor" currency="JPY"></data>`,
    ),
  }),
};

export const Compact: Story = {
  parameters: scenario('compact'),
  render: () => ({
    template: scene(
      'Revenue by region',
      'Hover a figure for the whole value; a screen reader reads the whole value in place of the rounding.',
      `<span slText>North America</span><data slAmount [value]="4831220.4" currency="USD" notation="compact"></data><span slText>Europe</span><data slAmount [value]="2290400" currency="USD" notation="compact"></data><span slText>Latin America</span><data slAmount [value]="918735.15" currency="USD" notation="compact" compactDisplay="long"></data><span slText>Group</span><data slAmount [value]="1200000000.0" currency="USD" notation="compact"></data>`,
    ),
  }),
};

export const Emphasis: Story = {
  parameters: scenario('emphasis'),
  render: () => ({
    template: scene(
      'A balance at display size',
      'The whole units carry the figure; currency and cents sit a step down on the same baseline, in the muted ink.',
      `<span slText>none</span><data slAmount [value]="128406.9" currency="USD" size="xl"></data><span slText>integer</span><data slAmount [value]="128406.9" currency="USD" size="xl" emphasis="integer"></data>`,
    ),
  }),
};

export const Tone: Story = {
  parameters: scenario('tone'),
  render: () => ({
    template: scene(
      'Against last month',
      'goodWhen is the valence the application states: a rise in revenue is success, a rise in costs is danger, a fall in returns is success.',
      `<span slText>Revenue · up</span><data slAmount [value]="18240" currency="USD" signDisplay="exceptZero" goodWhen="up"></data><span slText>Shipping costs · down</span><data slAmount [value]="3120.4" currency="USD" signDisplay="exceptZero" goodWhen="down"></data><span slText>Returns · down</span><data slAmount [value]="-940" currency="USD" signDisplay="exceptZero" goodWhen="down"></data><span slText>Refunds · none</span><data slAmount [value]="-120" currency="USD" signDisplay="exceptZero"></data><span slText>Fees · up, no change</span><data slAmount [value]="0" currency="USD" signDisplay="exceptZero" goodWhen="up"></data>`,
    ),
  }),
};

export const Column: Story = {
  parameters: scenario('column'),
  render: () => ({
    template: scene(
      'Partner payouts this week',
      'alignFraction={3}: the yen reserves a separator and three zeros, the euro and the dollar one zero, so every separator stands on one line.',
      `<span slText>PO-3301 · Alfreds Futterkiste</span><data slAmount [value]="12480.5" currency="EUR" currencyDisplay="code" [alignFraction]="3"></data><span slText>PO-3302 · Tokyo Traders</span><data slAmount [value]="1864000" currency="JPY" currencyDisplay="code" [alignFraction]="3"></data><span slText>PO-3303 · QUICK-Stop</span><data slAmount [value]="-320.75" currency="USD" currencyDisplay="code" [alignFraction]="3"></data><span slText>PO-3304 · Gulf Provisions</span><data slAmount [value]="845.125" currency="BHD" currencyDisplay="code" [alignFraction]="3"></data>`,
    ),
  }),
};

export const Sizes: Story = {
  parameters: scenario('sizes'),
  render: () => ({
    template: scene(
      'The steps of the type scale',
      'sm and md for a dense row, lg for a card, xl for the balance at the top of a screen; lg and xl take the semibold weight.',
      `<span slText>sm</span><data slAmount [value]="2099.32" currency="USD" size="sm"></data><span slText>md</span><data slAmount [value]="2099.32" currency="USD" size="md"></data><span slText>lg</span><data slAmount [value]="2099.32" currency="USD" size="lg"></data><span slText>xl</span><data slAmount [value]="2099.32" currency="USD" size="xl"></data>`,
    ),
  }),
};

export const Locale: Story = {
  parameters: scenario('locale'),
  render: () => ({
    template: scene(
      'One order total in four storefronts',
      'The locale decides the separators, the side of the currency and the digits; the sum is isolated, so the Arabic row reorders nothing around it.',
      `<span slText>en-US</span><sb-amount-in-locale locale="en-US" [value]="-1234.5" currency="USD"></sb-amount-in-locale><span slText>pt-BR</span><sb-amount-in-locale locale="pt-BR" [value]="-1234.5" currency="BRL"></sb-amount-in-locale><span slText>de-DE</span><sb-amount-in-locale locale="de-DE" [value]="-1234.5" currency="EUR"></sb-amount-in-locale><span slText>ar-EG</span><sb-amount-in-locale locale="ar-EG" [value]="-1234.5" currency="EGP"></sb-amount-in-locale><span slText>ja-JP</span><sb-amount-in-locale locale="ja-JP" [value]="-1234.5" currency="JPY"></sb-amount-in-locale>`,
    ),
  }),
};

export const Content: Story = {
  parameters: scenario('content'),
  render: () => ({
    template: scene(
      'Values the application chose',
      'Fifteen digits stay on one line, four fraction digits override the currency for a unit price, and a missing value draws the placeholder.',
      `<span slText>Group consolidated revenue</span><data slAmount [value]="987654321012.34" currency="USD"></data><span slText>Unit price of a fastener</span><data slAmount [value]="0.0042" currency="USD" [fractionDigits]="4"></data><span slText>Refund not yet issued</span><data slAmount [value]="null" currency="USD">—</data><span slText>Rounds to nought</span><data slAmount [value]="-0.001" currency="USD"></data>`,
    ),
  }),
};

export const Accessibility: Story = {
  parameters: scenario('accessibility'),
  render: () => ({
    template: scene(
      'What each of these announces',
      'The compact figure is read as $1,234,567.89; the padded yen is read without its reserved zeros; the negative keeps its sign in forced colors.',
      `<span slText>Compact</span><data slAmount [value]="1234567.89" currency="USD" notation="compact"></data><span slText>Padded yen</span><data slAmount [value]="1480" currency="JPY" [alignFraction]="2"></data><span slText>Debit, toned</span><data slAmount [value]="-42.1" currency="USD" goodWhen="up"></data>`,
    ),
  }),
};

export const Composition: Story = {
  decorators: [
    moduleMetadata({
      providers: [provideAmountDefaults({ currency: 'BRL', unit: 'minor', emphasis: 'integer' })],
    }),
  ],
  parameters: scenario('composition'),
  render: () => ({
    template: scene(
      'One decision for the application',
      'The provider states BRL cents and integer emphasis once; the total states only its size, and a sum that names USD still wins.',
      `<span slText>Subtotal</span><data slAmount [value]="124000"></data><span slText>Freight</span><data slAmount [value]="3890"></data><span slText>Total</span><data slAmount [value]="127890" size="lg"></data><span slText>Card fee, charged in dollars</span><data slAmount [value]="-4.35" currency="USD" unit="major"></data>`,
    ),
  }),
};
