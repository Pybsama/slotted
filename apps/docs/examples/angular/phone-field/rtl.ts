import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlPhoneField } from '@slotted/angular/phone-field';
import * as flags from 'country-flag-icons/string/3x2';

@Component({
  selector: 'app-phone-field-rtl',
  imports: [SlField, SlFieldLabel, SlPhoneField],
  template: `
    <div dir="rtl">
      <div slField>
        <label slFieldLabel>Branch phone</label>
        <sl-phone-field defaultValue="+20223456789" locale="ar-EG" [flags]="flags" />
      </div>
    </div>
  `,
})
export class PhoneFieldRtl {
  protected readonly flags = flags;
}
