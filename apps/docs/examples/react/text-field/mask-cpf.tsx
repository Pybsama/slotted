import { useState } from 'react';

import { cpfMask, isValidCpf } from '@slotted/core/mask';
import { Field, FieldDescription, FieldError, FieldLabel } from '@slotted/react/field';
import { TextField } from '@slotted/react/text-field';

export default function TextFieldMaskCpf() {
  const [cpf, setCpf] = useState('');

  const invalid = cpf.length === 11 && !isValidCpf(cpf);

  return (
    <Field invalid={invalid || undefined}>
      <FieldLabel>Taxpayer CPF</FieldLabel>
      <TextField mask={cpfMask} maskGuide mono value={cpf} onValueChange={setCpf} />
      <FieldDescription>11 digits, as 000.000.000-00.</FieldDescription>
      <FieldError live="polite" reserve>
        {invalid ? 'The check digits do not match. Review the last two digits.' : ''}
      </FieldError>
    </Field>
  );
}
