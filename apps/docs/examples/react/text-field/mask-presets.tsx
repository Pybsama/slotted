import { cardMask, cepMask, ibanMask, phoneBrMask, plateMask } from '@slotted/core/mask';
import { Field, FieldLabel } from '@slotted/react/field';
import { Grid } from '@slotted/react/grid';
import { TextField } from '@slotted/react/text-field';

export default function TextFieldMaskPresets() {
  return (
    <Grid columns={2} gap={4}>
      <Field>
        <FieldLabel>Delivery CEP</FieldLabel>
        <TextField defaultValue="01310100" mask={cepMask} mono />
      </Field>
      <Field>
        <FieldLabel>Driver phone</FieldLabel>
        <TextField defaultValue="11987654321" mask={phoneBrMask} mono />
      </Field>
      <Field>
        <FieldLabel>Truck plate</FieldLabel>
        <TextField defaultValue="BRA2E19" mask={plateMask} mono />
      </Field>
      <Field>
        <FieldLabel>Corporate card</FieldLabel>
        <TextField defaultValue="4111111111111111" mask={cardMask} mono />
      </Field>
      <Field>
        <FieldLabel>Supplier IBAN</FieldLabel>
        <TextField defaultValue="GB82WEST12345698765432" mask={ibanMask} mono />
      </Field>
    </Grid>
  );
}
