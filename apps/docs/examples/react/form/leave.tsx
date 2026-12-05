import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Form, FormActions } from '@slotted/react/form';
import { TextField } from '@slotted/react/text-field';
import { Text } from '@slotted/react/typography';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/* Edit a field, then follow the link or press Back: the dialog lists what would be lost. */
export default function FormLeave() {
  const [status, setStatus] = useState('Edit a field, then follow the link.');

  async function handleSubmit() {
    await wait(800);
    setStatus('Customer saved.');
  }

  return (
    <Form guardUnsaved onSubmit={handleSubmit}>
      <Field>
        <FieldLabel>Customer name</FieldLabel>
        <TextField defaultValue="Northwind Traders" name="customer" />
      </Field>
      <Field>
        <FieldLabel>Credit limit</FieldLabel>
        <TextField defaultValue="5000" inputMode="numeric" name="limit" />
      </Field>
      <Field>
        <FieldLabel>Purchase order</FieldLabel>
        <TextField name="po" />
      </Field>
      <FormActions align="between">
        <a href="?view=customers">Back to customers</a>
        <Button type="submit">Save customer</Button>
      </FormActions>
      <Text role="status" size="sm" tone="muted">
        {status}
      </Text>
    </Form>
  );
}
