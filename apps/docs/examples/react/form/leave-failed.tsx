import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Form, FormActions } from '@slotted/react/form';
import { TextField } from '@slotted/react/text-field';
import { Text } from '@slotted/react/typography';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/* The first save fails, as a lost connection would: the dialog stays and says so. */
export default function FormLeaveFailed() {
  const [attempts, setAttempts] = useState(0);

  async function handleSubmit() {
    const attempt = attempts + 1;

    setAttempts(attempt);
    await wait(800);

    if (attempt % 2 === 1) throw new Error('Network error');
  }

  return (
    <Form guardUnsaved onSubmit={handleSubmit}>
      <Field>
        <FieldLabel>Shipping address</FieldLabel>
        <TextField defaultValue="12 Harbor Way, Portland" name="address" />
      </Field>
      <Field>
        <FieldLabel>Delivery window</FieldLabel>
        <TextField defaultValue="8:00 to 12:00" name="window" />
      </Field>
      <FormActions align="between">
        <a href="?view=orders">Back to orders</a>
        <Button type="submit">Save order</Button>
      </FormActions>
      <Text role="status" size="sm" tone="muted">
        {`${String(attempts)} save attempts`}
      </Text>
    </Form>
  );
}
