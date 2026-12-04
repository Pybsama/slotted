import { Component, computed, inject, input } from '@angular/core';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { provideSlotted } from '@slotted/angular/i18n';
import { SlText } from '@slotted/angular/typography';

import { SlRollingNumber } from './rolling-number';
import { provideRollingNumberDefaults } from './rolling-number-defaults';
import type { RollingTrend } from './rolling-number-defaults';
import { ANGULAR_ROLLING_NUMBER_DOCS, ANGULAR_ROLLING_NUMBER_TOKENS } from './rolling-number.docs';

interface RollingNumberStoryArgs {
  value: number;
  trend: RollingTrend;
  animated: boolean;
}

/** A sum in euros written in the language it is given, for the scene that sets four side by side. */
@Component({
  selector: 'sb-rolling-number-in-locale',
  imports: [SlRollingNumber],
  providers: [
    provideSlotted(() => {
      const row = inject(RollingNumberInLocale);

      return { locale: computed(() => row.locale()) };
    }),
  ],
  template: `<data slRollingNumber [attr.lang]="locale()" [value]="value()" [format]="eur"></data>`,
})
class RollingNumberInLocale {
  readonly locale = input.required<string>();
  readonly value = input.required<number>();
  protected readonly eur = { style: 'currency', currency: 'EUR' } as const;
}

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(ANGULAR_ROLLING_NUMBER_DOCS.rollingNumber.scenes, {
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

const meta: Meta<RollingNumberStoryArgs> = {
  title: 'Components/RollingNumber',
  component: SlRollingNumber,
  decorators: [moduleMetadata({ imports: [RollingNumberInLocale, SlRollingNumber, SlText] })],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'RollingNumber',
        description: 'A number whose changed digits roll to the new value.',
        framework: 'Angular',
        ...ANGULAR_ROLLING_NUMBER_DOCS.rollingNumber,
        tokens: ANGULAR_ROLLING_NUMBER_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
};

export default meta;
type Story = StoryObj<RollingNumberStoryArgs>;

/** One demonstration: its name, what to look at, and a two-column list of label and number. */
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
  args: { value: 1284, trend: 'auto', animated: true },
  parameters: { ...scenario('playground'), controls: { disable: false } },
  render: (args) => ({
    props: args,
    template: `
      <div class="slotted-demo-stage" data-layout="prose">
        <p slText>Orders today: <data slRollingNumber [value]="value" [trend]="trend" [animated]="animated"></data></p>
      </div>`,
  }),
};

export const Kpi: Story = {
  parameters: scenario('kpi'),
  render: () => ({
    template: scene(
      'Units picked this shift',
      'A feed reports every two seconds; change the value in the playground to see a report roll.',
      `<span slText>Units picked</span><data slRollingNumber [value]="4812"></data><span slText>Reports received</span><data slRollingNumber [value]="12"></data>`,
    ),
  }),
};

export const Magnitude: Story = {
  parameters: scenario('magnitude'),
  render: () => ({
    template: scene(
      'From one place to five',
      'The new places of 10,000 roll up from 0; the ones keep their column.',
      `<span slText>Before</span><data slRollingNumber [value]="9"></data><span slText>After</span><data slRollingNumber [value]="10000"></data>`,
    ),
  }),
};

export const Negative: Story = {
  parameters: scenario('negative'),
  render: () => ({
    template: scene(
      'Net stock change',
      'signDisplay="exceptZero" writes a plus and a minus sign, U+2212.',
      `<span slText>Reno</span><data slRollingNumber [value]="12" [format]="{ signDisplay: 'exceptZero' }"></data><span slText>Columbus</span><data slRollingNumber [value]="-13" [format]="{ signDisplay: 'exceptZero' }"></data>`,
    ),
  }),
};

export const Currency: Story = {
  parameters: scenario('currency'),
  render: () => ({
    template: scene(
      'Revenue today',
      'The dollar sign and the comma are symbols that do not roll.',
      `<span slText>Revenue</span><data slRollingNumber [value]="184200" [format]="{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }"></data>`,
    ),
  }),
};

export const Decimal: Story = {
  parameters: scenario('decimal'),
  render: () => ({
    template: scene(
      'Weights and rates',
      'Tenths and hundredths each have a column; kg and % do not roll.',
      `<span slText>Average parcel weight</span><data slRollingNumber [value]="12.48" [format]="{ style: 'unit', unit: 'kilogram', minimumFractionDigits: 2 }"></data><span slText>On-time rate</span><data slRollingNumber [value]="0.974" [format]="{ style: 'percent', minimumFractionDigits: 1 }"></data>`,
    ),
  }),
};

export const Trend: Story = {
  parameters: scenario('trend'),
  render: () => ({
    template: scene(
      'Three directions',
      'auto follows the sign of the change; up and down roll one way whatever the change.',
      `<span slText>auto</span><data slRollingNumber [value]="128"></data><span slText>up</span><data slRollingNumber [value]="128" trend="up"></data><span slText>down</span><data slRollingNumber [value]="128" trend="down"></data>`,
    ),
  }),
};

export const Interrupt: Story = {
  parameters: scenario('interrupt'),
  render: () => ({
    template: scene(
      'Parcels scanned',
      'Change the value twice in the playground before a roll ends: the second roll starts where the first stands.',
      `<span slText>Scanned</span><data slRollingNumber [value]="41"></data>`,
    ),
  }),
};

export const Reduced: Story = {
  parameters: scenario('reduced'),
  render: () => ({
    template: scene(
      'Without motion',
      'animated={false} replaces the digits in one step, as every number does under reduced motion.',
      `<span slText>Rolling</span><data slRollingNumber [value]="320"></data><span slText>Replaced</span><data slRollingNumber [value]="320" [animated]="false"></data>`,
    ),
  }),
};

export const Locale: Story = {
  parameters: scenario('locale'),
  render: () => ({
    template: scene(
      'One sum in four languages',
      'The digits that roll are the locale’s; ar-EG rolls Arabic-Indic digits.',
      `<span slText>en-US</span><sb-rolling-number-in-locale locale="en-US" [value]="1480.5"></sb-rolling-number-in-locale><span slText>pt-BR</span><sb-rolling-number-in-locale locale="pt-BR" [value]="1480.5"></sb-rolling-number-in-locale><span slText>de-DE</span><sb-rolling-number-in-locale locale="de-DE" [value]="1480.5"></sb-rolling-number-in-locale><span slText>ar-EG</span><sb-rolling-number-in-locale locale="ar-EG" [value]="1480.5"></sb-rolling-number-in-locale>`,
    ),
  }),
};

export const Accessibility: Story = {
  parameters: scenario('accessibility'),
  render: () => ({
    template: scene(
      'What each of these announces',
      'A reader hears "1,285" and "$184,200", never the digits of the strips.',
      `<span slText>Orders</span><data slRollingNumber [value]="1285"></data><span slText>Revenue</span><data slRollingNumber [value]="184200" [format]="{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }"></data>`,
    ),
  }),
};

export const Composition: Story = {
  decorators: [
    moduleMetadata({
      providers: [
        provideRollingNumberDefaults({
          format: { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 },
          trend: 'up',
        }),
      ],
    }),
  ],
  parameters: scenario('composition'),
  render: () => ({
    template: scene(
      'The finance board',
      'The provider writes euros and rolls up; the margin states its own format.',
      `<span slText>Booked revenue</span><data slRollingNumber [value]="412000"></data><span slText>Open receivables</span><data slRollingNumber [value]="96300"></data><span slText>Gross margin</span><data slRollingNumber [value]="0.412" [format]="{ style: 'percent', minimumFractionDigits: 1 }"></data>`,
    ),
  }),
};
