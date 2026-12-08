import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '../description-list';
import { NumberField } from '../number-field';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../select';
import type { SelectSelection } from '../select';
import { Stack } from '../stack';
import { Switch } from '../switch';
import {
  Table,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableContent,
  TableHead,
  TableRow,
  TableRowHeader,
} from '../table';
import { Textarea } from '../textarea';
import { TextField } from '../text-field';
import { InlineEdit } from './inline-edit';
import { REACT_INLINE_EDIT_DOCS, REACT_INLINE_EDIT_TOKENS } from './inline-edit.docs';

const CARRIERS = [
  { value: 'kestrel', label: 'Kestrel Freight' },
  { value: 'bluewater', label: 'Bluewater Logistics' },
  { value: 'northline', label: 'Northline Express' },
];

const LINES = [
  { sku: 'PRD-0412', product: 'Chai', note: 'Seasonal blend' },
  { sku: 'PRD-0413', product: 'Chang', note: '' },
  { sku: 'PRD-0414', product: 'Aniseed Syrup', note: 'Glass bottles, fragile' },
];

const TAKEN = ['Chai', 'Chang', 'Aniseed Syrup'];

const carrierName = (value: SelectSelection) =>
  CARRIERS.find((carrier) => carrier.value === value)?.label ?? '';

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener('abort', () => clearTimeout(timer));
  });

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(REACT_INLINE_EDIT_DOCS['inline-edit'].scenes, {
    playground: Playground,
    details: Details,
    title: Title,
    multiline: Multiline,
    select: SelectChoice,
    failure: Failure,
    cell: Cell,
    states: States,
    rtl: Rtl,
  }) as never;

const meta = {
  title: 'Components/Inline Edit',
  component: InlineEdit,
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Inline Edit',
        description: 'A value read and edited in the same box.',
        framework: 'React',
        ...REACT_INLINE_EDIT_DOCS['inline-edit'],
        tokens: REACT_INLINE_EDIT_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
  args: { children: () => null, label: 'Value' },
} satisfies Meta<typeof InlineEdit>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  parameters: scenario('playground'),
  render: () => (
    <InlineEdit defaultValue="Harbor Street Grocers" label="Customer">
      {(field) => <TextField {...field} />}
    </InlineEdit>
  ),
};

export const Details: Story = {
  parameters: scenario('details'),
  render: () => (
    <DescriptionList>
      <DescriptionListItem>
        <DescriptionListTerm>Customer</DescriptionListTerm>
        <DescriptionListDescription>
          <InlineEdit defaultValue="Harbor Street Grocers" label="Customer">
            {(field) => <TextField {...field} />}
          </InlineEdit>
        </DescriptionListDescription>
      </DescriptionListItem>
      <DescriptionListItem>
        <DescriptionListTerm>PO number</DescriptionListTerm>
        <DescriptionListDescription>
          <InlineEdit label="PO number" placeholder="Add a PO number">
            {(field) => <TextField {...field} />}
          </InlineEdit>
        </DescriptionListDescription>
      </DescriptionListItem>
      <DescriptionListItem>
        <DescriptionListTerm>Pallets</DescriptionListTerm>
        <DescriptionListDescription>
          <InlineEdit<number | null> defaultValue={6} label="Pallets">
            {(field) => <NumberField {...field} min={1} />}
          </InlineEdit>
        </DescriptionListDescription>
      </DescriptionListItem>
    </DescriptionList>
  ),
};

export const Title: Story = {
  parameters: scenario('title'),
  render: () => (
    <InlineEdit defaultValue="Q3 replenishment plan" label="Plan name" size="lg">
      {(field) => <TextField {...field} />}
    </InlineEdit>
  ),
};

export const Multiline: Story = {
  parameters: scenario('multiline'),
  render: () => (
    <InlineEdit
      defaultValue={
        'Deliver to the loading bay on Pier Road.\nCall the night manager 30 minutes before arrival.'
      }
      label="Delivery instructions"
      multiline
    >
      {(field) => <Textarea {...field} rows={3} />}
    </InlineEdit>
  ),
};

export const SelectChoice: Story = {
  name: 'Select',
  parameters: scenario('select'),
  render: () => (
    <InlineEdit<SelectSelection> defaultValue="kestrel" label="Carrier" renderValue={carrierName}>
      {({ invalid, onValueChange, size, value, ...named }) => (
        <Select invalid={invalid} onValueChange={onValueChange} size={size} value={value}>
          <SelectTrigger {...named}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CARRIERS.map((carrier) => (
              <SelectItem key={carrier.value} value={carrier.value}>
                {carrier.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </InlineEdit>
  ),
};

export const Failure: Story = {
  parameters: scenario('failure'),
  render: function Render() {
    const [offline, setOffline] = useState(false);

    async function saveName(name: string, { signal }: { signal: AbortSignal }) {
      await wait(700, signal);
      if (offline) throw new Error('Catalog service unavailable');
      if (TAKEN.includes(name.trim())) return `${name.trim()} is already in the catalog.`;
    }

    return (
      <Stack gap={4}>
        <InlineEdit defaultValue="Ikura" label="Product name" onCommit={saveName}>
          {(field) => <TextField {...field} />}
        </InlineEdit>
        <Switch checked={offline} onCheckedChange={setOffline}>
          Catalog offline
        </Switch>
      </Stack>
    );
  },
};

export const Cell: Story = {
  parameters: scenario('cell'),
  render: () => (
    <Table columns={3}>
      <TableContent aria-label="Receiving notes">
        <TableHead>
          <TableRow>
            <TableColumnHeader>SKU</TableColumnHeader>
            <TableColumnHeader>Product</TableColumnHeader>
            <TableColumnHeader>Note</TableColumnHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {LINES.map((line) => (
            <TableRow key={line.sku} value={line.sku}>
              <TableRowHeader text="nowrap">{line.sku}</TableRowHeader>
              <TableCell>{line.product}</TableCell>
              <TableCell>
                <InlineEdit
                  defaultValue={line.note}
                  label={`Note for ${line.sku}`}
                  placeholder="Add a note"
                  size="sm"
                >
                  {(field) => <TextField {...field} variant="plain" />}
                </InlineEdit>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TableContent>
    </Table>
  ),
};

export const States: Story = {
  parameters: scenario('states'),
  render: () => (
    <Stack gap={4}>
      <InlineEdit label="Contact">{(field) => <TextField {...field} />}</InlineEdit>
      <InlineEdit defaultEditing defaultValue="Dock 4" label="Dock">
        {(field) => <TextField {...field} />}
      </InlineEdit>
      <InlineEdit defaultValue="Approved by finance" disabled label="Status">
        {(field) => <TextField {...field} />}
      </InlineEdit>
      <InlineEdit defaultValue="SO-10482" label="Order" readOnly>
        {(field) => <TextField {...field} />}
      </InlineEdit>
    </Stack>
  ),
};

export const Rtl: Story = {
  parameters: scenario('rtl'),
  render: () => (
    <div dir="rtl">
      <InlineEdit defaultValue="Dubai branch, Jebel Ali warehouse" label="Branch">
        {(field) => <TextField {...field} />}
      </InlineEdit>
    </div>
  ),
};
