import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlGrid } from '@slotted/angular/grid';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { cardMask, cepMask, ibanMask, phoneBrMask, plateMask } from '@slotted/core/mask';

@Component({
  selector: 'app-text-field-mask-presets',
  imports: [SlField, SlFieldLabel, SlGrid, SlTextField, SlTextFieldInput],
  template: `
    <div slGrid [columns]="2" [gap]="4">
      <div slField>
        <label slFieldLabel>Delivery CEP</label>
        <div slTextField mono>
          <input slTextFieldInput defaultValue="01310100" [mask]="cepMask" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Driver phone</label>
        <div slTextField mono>
          <input slTextFieldInput defaultValue="11987654321" [mask]="phoneBrMask" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Truck plate</label>
        <div slTextField mono>
          <input slTextFieldInput defaultValue="BRA2E19" [mask]="plateMask" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Corporate card</label>
        <div slTextField mono>
          <input slTextFieldInput defaultValue="4111111111111111" [mask]="cardMask" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Supplier IBAN</label>
        <div slTextField mono>
          <input slTextFieldInput defaultValue="GB82WEST12345698765432" [mask]="ibanMask" />
        </div>
      </div>
    </div>
  `,
})
export class TextFieldMaskPresets {
  protected readonly cardMask = cardMask;
  protected readonly cepMask = cepMask;
  protected readonly ibanMask = ibanMask;
  protected readonly phoneBrMask = phoneBrMask;
  protected readonly plateMask = plateMask;
}
