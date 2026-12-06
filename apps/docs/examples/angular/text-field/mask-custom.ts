import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { defineTextMask } from '@slotted/core/mask';

const D = /\d/;

/** A purchase order number: PO-, the year, then a five-digit sequence. */
const purchaseOrderMask = defineTextMask({
  id: 'purchase-order',
  inputMode: 'numeric',
  pattern: () => ['P', 'O', '-', D, D, D, D, '-', D, D, D, D, D],
});

@Component({
  selector: 'app-text-field-mask-custom',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlTextField, SlTextFieldInput],
  template: `
    <div slField>
      <label slFieldLabel>Purchase order</label>
      <div slTextField mono>
        <input slTextFieldInput maskGuide [mask]="purchaseOrderMask" />
      </div>
      <span slFieldDescription>Type the year and the sequence; PO- is written for you.</span>
    </div>
  `,
})
export class TextFieldMaskCustom {
  protected readonly purchaseOrderMask = purchaseOrderMask;
}
