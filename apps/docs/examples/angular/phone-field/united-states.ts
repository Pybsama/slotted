import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlPhoneField } from '@slotted/angular/phone-field';
import * as flags from 'country-flag-icons/string/3x2';

@Component({
  selector: 'app-phone-field-united-states',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlPhoneField],
  template: `
    <div slField>
      <label slFieldLabel>Warehouse phone</label>
      <sl-phone-field defaultCountry="US" defaultValue="+12015550123" [flags]="flags" />
      <span slFieldDescription>Area code first, as (201) 555-0123.</span>
    </div>
  `,
})
export class PhoneFieldUnitedStates {
  protected readonly flags = flags;
}
