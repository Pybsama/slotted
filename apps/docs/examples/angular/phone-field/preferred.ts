import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlPhoneField } from '@slotted/angular/phone-field';
import * as flags from 'country-flag-icons/string/3x2';

@Component({
  selector: 'app-phone-field-preferred',
  imports: [SlField, SlFieldLabel, SlPhoneField],
  template: `
    <div slField>
      <label slFieldLabel>Customer phone</label>
      <sl-phone-field defaultCountry="PT" [flags]="flags" [preferredCountries]="preferred" />
    </div>
  `,
})
export class PhoneFieldPreferred {
  protected readonly flags = flags;
  protected readonly preferred = ['BR', 'PT', 'AO', 'MZ'];
}
