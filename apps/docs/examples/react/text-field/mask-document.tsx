import { useState } from 'react';

import { cpfCnpjMask, isValidCnpj, isValidCpf } from '@slotted/core/mask';
import { Field, FieldDescription, FieldError, FieldLabel } from '@slotted/react/field';
import { TextField } from '@slotted/react/text-field';

export default function TextFieldMaskDocument() {
  const [taxId, setTaxId] = useState('12ABC34501DE35');

  const kind = taxId.length > 11 || /[A-Z]/.test(taxId) ? 'CNPJ' : 'CPF';
  const complete = taxId.length === (kind === 'CNPJ' ? 14 : 11);
  const valid = kind === 'CNPJ' ? isValidCnpj(taxId) : isValidCpf(taxId);

  return (
    <Field invalid={(complete && !valid) || undefined}>
      <FieldLabel>Customer document</FieldLabel>
      <TextField mask={cpfCnpjMask} mono value={taxId} onValueChange={setTaxId} />
      <FieldDescription>CPF or CNPJ, letters included. Reading as {kind}.</FieldDescription>
      <FieldError live="polite" reserve>
        {complete && !valid ? `This ${kind} does not pass its check digits.` : ''}
      </FieldError>
    </Field>
  );
}
