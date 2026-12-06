import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlPhoneField } from '@slotted/angular/phone-field';

@Component({
  selector: 'app-phone-field-flags',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlPhoneField],
  template: `
    <div slField>
      <label slFieldLabel>Office phone</label>
      <sl-phone-field defaultCountry="DE" defaultValue="+49301234567" [countries]="countries" />
      <span slFieldDescription>Without flags passed in, the country reads as its ISO code.</span>
    </div>
  `,
})
export class PhoneFieldFlags {
  protected readonly countries = ['DE', 'AT', 'CH'];
}
