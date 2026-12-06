import { useState } from 'react';

import { phoneBrMask } from '@slotted/core/mask';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';

export default function TextFieldMaskValue() {
  const [raw, setRaw] = useState('1134567890');
  const [formatted, setFormatted] = useState('(11) 3456-7890');

  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Warehouse phone</FieldLabel>
        <TextField mask={phoneBrMask} mono value={raw} onValueChange={setRaw} />
        <FieldDescription>The model holds {raw || 'nothing'}.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Warehouse phone, as it reads</FieldLabel>
        <TextField
          mask={phoneBrMask}
          maskValue="formatted"
          mono
          value={formatted}
          onValueChange={setFormatted}
        />
        <FieldDescription>The model holds {formatted || 'nothing'}.</FieldDescription>
      </Field>
    </Stack>
  );
}
