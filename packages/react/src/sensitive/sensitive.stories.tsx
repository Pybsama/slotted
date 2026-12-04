import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

import { Amount } from '../amount';
import { SlottedProvider } from '../i18n';
import { Switch } from '../switch';
import { Text } from '../typography';
import { Sensitive } from './sensitive';
import { SensitiveDefaultsProvider } from './sensitive-defaults';
import { SensitivePrivacyProvider, useSensitivePrivacy } from './sensitive-privacy';
import { REACT_SENSITIVE_DOCS, REACT_SENSITIVE_TOKENS } from './sensitive.docs';

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(REACT_SENSITIVE_DOCS.sensitive.scenes, {
    playground: Playground,
    balance: Balance,
    partial: Partial,
    table: Table,
    hold: Hold,
    timeout: Timeout,
    locale: Locale,
    accessibility: Accessibility,
    composition: Composition,
    privacy: Privacy,
  }) as never;

const meta = {
  title: 'Components/Sensitive',
  component: Sensitive,
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Sensitive',
        description: 'A value covered by a mosaic until the reader reveals it.',
        framework: 'React',
        ...REACT_SENSITIVE_DOCS.sensitive,
        tokens: REACT_SENSITIVE_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
} satisfies Meta<typeof Sensitive>;

export default meta;
type Story = StoryObj<typeof meta>;

interface SceneProps {
  children: ReactNode;
  label: string;
  note: string;
}

/** One demonstration: its name, what to look at, and a two-column list of label and value. */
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

/** The switch of the privacy scene, reading and setting the mode of its provider. */
function PrivacySwitch() {
  const privacy = useSensitivePrivacy();

  return (
    <Switch checked={privacy.hidden} labelPlacement="start" onCheckedChange={privacy.setHidden}>
      Hide balances
    </Switch>
  );
}

export const Playground: Story = {
  args: { label: 'balance', children: '$48,213.07', reveal: 'toggle', hideAfter: null },
  parameters: { ...scenario('playground'), controls: { disable: false } },
  render: (args) => (
    <div className="slotted-demo-stage" data-layout="prose">
      <Text>
        Payroll account balance: <Sensitive {...args} />
      </Text>
    </div>
  ),
};

export const Balance: Story = {
  args: { label: '', children: '' },
  parameters: scenario('balance'),
  render: () => (
    <Scene label={'Balances'} note={'The mosaic is as tall as the figure it covers.'}>
      <Text>Operating account</Text>
      <span>
        <Sensitive label="operating account balance">
          <Amount value={48213.07} currency="USD" />
        </Sensitive>
      </span>
      <Text>Payroll account</Text>
      <span>
        <Sensitive label="payroll account balance">
          <Amount value={112540} currency="USD" />
        </Sensitive>
      </span>
    </Scene>
  ),
};

export const Partial: Story = {
  args: { label: '', children: '' },
  parameters: scenario('partial'),
  render: () => (
    <Scene label={'Part of a value'} note={'Only the identifying part is covered.'}>
      <Text>Corporate card</Text>
      <span>
        <Sensitive label="card number">4242 4242 4242</Sensitive> 4242
      </span>
      <Text>Live secret key</Text>
      <span>
        sk_live_<Sensitive label="live secret key">51HxQ2eLkd83JsPq0Z</Sensitive>
      </span>
    </Scene>
  ),
};

export const Table: Story = {
  args: { label: '', children: '' },
  parameters: scenario('table'),
  render: () => (
    <Scene label={'Supplier IBANs'} note={'Three rows, three patterns.'}>
      <Text>Exotic Liquids</Text>
      <span>
        <Sensitive label="IBAN of Exotic Liquids">GB33 BUKB 2020 1555 5555 55</Sensitive>
      </span>
      <Text>Tokyo Traders</Text>
      <span>
        <Sensitive label="IBAN of Tokyo Traders">DE89 3704 0044 0532 0130 00</Sensitive>
      </span>
      <Text>Pavlova, Ltd.</Text>
      <span>
        <Sensitive label="IBAN of Pavlova, Ltd.">FR14 2004 1010 0505 0001 3M02 606</Sensitive>
      </span>
    </Scene>
  ),
};

export const Hold: Story = {
  args: { label: '', children: '' },
  parameters: scenario('hold'),
  render: () => (
    <Scene label={'Shown while held'} note={'Press and hold the mosaic, or hold Space on it.'}>
      <Text>Warehouse alarm code</Text>
      <span>
        <Sensitive label="alarm code" reveal="hold">
          4471-09
        </Sensitive>
      </span>
    </Scene>
  ),
};

export const Timeout: Story = {
  args: { label: '', children: '' },
  parameters: scenario('timeout'),
  render: () => (
    <Scene label={'Hidden after five seconds'} note={'Reveal the PIN and wait.'}>
      <Text>Gate PIN, Reno dock 4</Text>
      <span>
        <Sensitive label="gate PIN" hideAfter={5000}>
          902114
        </Sensitive>
      </span>
    </Scene>
  ),
};

export const Locale: Story = {
  args: { label: '', children: '' },
  parameters: scenario('locale'),
  render: () => (
    <Scene label={'Two locales'} note={'The pt-BR mask is named Mostrar saldo.'}>
      <Text>en-US</Text>
      <span>
        <Sensitive label="balance">
          <Amount value={1480.5} currency="USD" />
        </Sensitive>
      </span>
      <Text>pt-BR</Text>
      <span>
        <SlottedProvider locale="pt-BR" catalogs={{ 'pt-BR': PT_BR }}>
          <Sensitive label="saldo">
            <Amount value={1480.5} currency="BRL" />
          </Sensitive>
        </SlottedProvider>
      </span>
    </Scene>
  ),
};

export const Accessibility: Story = {
  args: { label: '', children: '' },
  parameters: scenario('accessibility'),
  render: () => (
    <Scene
      label={'A control and a bare mosaic'}
      note={'The first is a toggle button named Show balance; the second announces nothing.'}
    >
      <Text>With its control</Text>
      <span>
        <Sensitive label="balance">$48,213.07</Sensitive>
      </span>
      <Text>reveal="none"</Text>
      <span>
        <Sensitive label="balance" reveal="none">
          $48,213.07
        </Sensitive>
      </span>
    </Scene>
  ),
};

export const Composition: Story = {
  args: { label: '', children: '' },
  parameters: scenario('composition'),
  render: () => (
    <SensitiveDefaultsProvider hideAfter={10_000}>
      <Scene
        label={'The vault'}
        note={'Every secret hides after ten seconds; the recovery code reveals only while held.'}
      >
        <Text>SFTP password</Text>
        <span>
          <Sensitive label="SFTP password">Kx7!pq2Lw</Sensitive>
        </span>
        <Text>Recovery code</Text>
        <span>
          <Sensitive label="recovery code" reveal="hold">
            8F2K-QM4T-77ZD
          </Sensitive>
        </span>
      </Scene>
    </SensitiveDefaultsProvider>
  ),
};

export const Privacy: Story = {
  args: { label: '', children: '' },
  parameters: scenario('privacy'),
  render: () => (
    <SensitivePrivacyProvider>
      <Scene label={'One switch'} note={'The switch hides and shows both balances.'}>
        <Text>Privacy</Text>
        <PrivacySwitch />
        <Text>Operating account</Text>
        <span>
          <Sensitive label="operating account balance">
            <Amount value={48213.07} currency="USD" />
          </Sensitive>
        </span>
        <Text>Payroll account</Text>
        <span>
          <Sensitive label="payroll account balance">
            <Amount value={112540} currency="USD" />
          </Sensitive>
        </span>
      </Scene>
    </SensitivePrivacyProvider>
  ),
};
