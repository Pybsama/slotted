import { defineTextMask } from '@slotted/core/mask';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { TextField } from '@slotted/react/text-field';

const D = /\d/;

/** A purchase order number: PO-, the year, then a five-digit sequence. */
const purchaseOrderMask = defineTextMask({
  id: 'purchase-order',
  inputMode: 'numeric',
  pattern: () => ['P', 'O', '-', D, D, D, D, '-', D, D, D, D, D],
});

export default function TextFieldMaskCustom() {
  return (
    <Field>
      <FieldLabel>Purchase order</FieldLabel>
      <TextField mask={purchaseOrderMask} maskGuide mono />
      <FieldDescription>Type the year and the sequence; PO- is written for you.</FieldDescription>
    </Field>
  );
}
