import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Form } from '@slotted/react/form';
import type { FormLeaveBlocker } from '@slotted/react/form';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';
import { Text } from '@slotted/react/typography';

type View = 'profile' | 'orders';

/*
 * The application's router blocks its own navigations. These few lines stand
 * in for `useBlocker(dirty)` of React Router or TanStack Router, which hand
 * the form the same shape.
 */
export default function FormLeaveRouter() {
  const [view, setView] = useState<View>('profile');
  const [dirty, setDirty] = useState(false);
  const [next, setNext] = useState<View | null>(null);
  const blocker: FormLeaveBlocker = {
    state: next === null ? 'unblocked' : 'blocked',
    proceed: () => {
      setView(next ?? view);
      setNext(null);
      setDirty(false);
    },
    reset: () => setNext(null),
  };

  function go(target: View) {
    if (dirty && target !== view) setNext(target);
    else setView(target);
  }

  return (
    <Stack gap={4}>
      <Inline gap={2}>
        <Button
          size="sm"
          variant={view === 'profile' ? 'solid' : 'ghost'}
          onClick={() => go('profile')}
        >
          Profile
        </Button>
        <Button
          size="sm"
          variant={view === 'orders' ? 'solid' : 'ghost'}
          onClick={() => go('orders')}
        >
          Orders
        </Button>
      </Inline>
      {view === 'profile' && (
        <Form guardUnsaved={blocker} onDirtyChange={setDirty}>
          <Field>
            <FieldLabel>Contact name</FieldLabel>
            <TextField defaultValue="Maria Anders" name="contact" />
          </Field>
          <Field>
            <FieldLabel>Phone</FieldLabel>
            <TextField defaultValue="030-0074321" name="phone" />
          </Field>
        </Form>
      )}
      {view === 'orders' && <Text tone="muted">Twelve open orders.</Text>}
    </Stack>
  );
}
