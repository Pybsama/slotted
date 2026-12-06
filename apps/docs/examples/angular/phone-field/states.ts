import { Component } from '@angular/core';
import { SlField, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlPhoneField } from '@slotted/angular/phone-field';
import { SlStack } from '@slotted/angular/stack';
import * as flags from 'country-flag-icons/string/3x2';

@Component({
  selector: 'app-phone-field-states',
  imports: [SlField, SlFieldError, SlFieldLabel, SlPhoneField, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField invalid>
        <label slFieldLabel>Emergency contact</label>
        <sl-phone-field defaultValue="+55119876" [flags]="flags" />
        <span slFieldError>Enter the full number, area code included.</span>
      </div>
      <div slField readOnly>
        <label slFieldLabel>Account owner</label>
        <sl-phone-field defaultValue="+5511987654321" [flags]="flags" />
      </div>
      <div slField disabled>
        <label slFieldLabel>Fax</label>
        <sl-phone-field defaultValue="+551134567890" [flags]="flags" />
      </div>
    </div>
  `,
})
export class PhoneFieldStates {
  protected readonly flags = flags;
}
