import { phoneValidity } from '@slotted/core/phone';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/react-vite';
import * as flags from 'country-flag-icons/string/3x2';
import { useState } from 'react';

import { Field, FieldDescription, FieldError, FieldLabel } from '../field';
import { Stack } from '../stack';
import { PhoneField } from './phone-field';
import { REACT_PHONE_FIELD_DOCS, REACT_PHONE_FIELD_TOKENS } from './phone-field.docs';

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(REACT_PHONE_FIELD_DOCS.phoneField.scenes, {
    playground: Playground,
    brazil: Brazil,
    'united-states': UnitedStates,
    paste: Paste,
    validity: Validity,
    preferred: Preferred,
    flags: Flags,
    sizes: Sizes,
    states: States,
    rtl: Rtl,
  }) as never;

const meta = {
  title: 'Components/PhoneField',
  component: PhoneField,
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'PhoneField',
        description: 'A phone number with its country, kept in E.164.',
        framework: 'React',
        ...REACT_PHONE_FIELD_DOCS.phoneField,
        tokens: REACT_PHONE_FIELD_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
} satisfies Meta<typeof PhoneField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { size: 'md', variant: 'outline', disabled: false, readOnly: false, invalid: false },
  parameters: { ...scenario('playground'), controls: { disable: false } },
  render: (args) => (
    <PhoneField {...args} aria-label="Phone" defaultValue="+5511987654321" flags={flags} />
  ),
};

export const Brazil: Story = {
  parameters: scenario('brazil'),
  render: function Render() {
    const [phone, setPhone] = useState('+5511987654321');

    return (
      <Field>
        <FieldLabel>Driver phone</FieldLabel>
        <PhoneField flags={flags} value={phone} onValueChange={setPhone} />
        <FieldDescription>Saved as {phone || 'nothing'}.</FieldDescription>
      </Field>
    );
  },
};

export const UnitedStates: Story = {
  parameters: scenario('united-states'),
  render: () => (
    <Field>
      <FieldLabel>Warehouse phone</FieldLabel>
      <PhoneField defaultCountry="US" defaultValue="+12015550123" flags={flags} />
    </Field>
  ),
};

export const Paste: Story = {
  parameters: scenario('paste'),
  render: function Render() {
    const [phone, setPhone] = useState('');

    return (
      <Field>
        <FieldLabel>Supplier phone</FieldLabel>
        <PhoneField defaultCountry="BR" flags={flags} value={phone} onValueChange={setPhone} />
        <FieldDescription>Paste +44 20 7946 0958. Now {phone || 'no number'}.</FieldDescription>
      </Field>
    );
  },
};

export const Validity: Story = {
  parameters: scenario('validity'),
  render: function Render() {
    const [phone, setPhone] = useState('+12005550123');

    const validity = phoneValidity(phone);
    const wrong = validity === 'possible' || validity === 'invalid';

    return (
      <Field invalid={wrong || undefined}>
        <FieldLabel>Billing contact</FieldLabel>
        <PhoneField flags={flags} value={phone} onValueChange={setPhone} />
        <FieldDescription>Checked against the numbering plan: {validity}.</FieldDescription>
        <FieldError live="polite" reserve>
          {wrong ? 'No carrier uses numbers that start like this.' : ''}
        </FieldError>
      </Field>
    );
  },
};

export const Preferred: Story = {
  parameters: scenario('preferred'),
  render: () => (
    <PhoneField
      aria-label="Customer phone"
      defaultCountry="PT"
      flags={flags}
      preferredCountries={['BR', 'PT', 'AO', 'MZ']}
    />
  ),
};

export const Flags: Story = {
  parameters: scenario('flags'),
  render: () => (
    <PhoneField
      aria-label="Office phone"
      countries={['DE', 'AT', 'CH']}
      defaultCountry="DE"
      defaultValue="+49301234567"
    />
  ),
};

export const Sizes: Story = {
  parameters: scenario('sizes'),
  render: () => (
    <Stack gap={3}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <PhoneField
          key={size}
          aria-label={`Phone, ${size}`}
          defaultValue="+5511987654321"
          flags={flags}
          size={size}
        />
      ))}
    </Stack>
  ),
};

export const States: Story = {
  parameters: scenario('states'),
  render: () => (
    <Stack gap={4}>
      <Field invalid>
        <FieldLabel>Emergency contact</FieldLabel>
        <PhoneField defaultValue="+55119876" flags={flags} />
        <FieldError>Enter the full number, area code included.</FieldError>
      </Field>
      <Field readOnly>
        <FieldLabel>Account owner</FieldLabel>
        <PhoneField defaultValue="+5511987654321" flags={flags} />
      </Field>
      <Field disabled>
        <FieldLabel>Fax</FieldLabel>
        <PhoneField defaultValue="+551134567890" flags={flags} />
      </Field>
    </Stack>
  ),
};

export const Rtl: Story = {
  parameters: scenario('rtl'),
  render: () => (
    <div dir="rtl">
      <PhoneField
        aria-label="Branch phone"
        defaultValue="+20223456789"
        flags={flags}
        locale="ar-EG"
      />
    </div>
  ),
};
