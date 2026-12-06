import { Component } from '@angular/core';
import { SlPhoneField } from '@slotted/angular/phone-field';
import { SlStack } from '@slotted/angular/stack';
import * as flags from 'country-flag-icons/string/3x2';

@Component({
  selector: 'app-phone-field-sizes',
  imports: [SlPhoneField, SlStack],
  template: `
    <div slStack [gap]="3">
      <sl-phone-field
        aria-label="Phone, small"
        defaultValue="+5511987654321"
        size="sm"
        [flags]="flags"
      />
      <sl-phone-field
        aria-label="Phone, medium"
        defaultValue="+5511987654321"
        size="md"
        [flags]="flags"
      />
      <sl-phone-field
        aria-label="Phone, large"
        defaultValue="+5511987654321"
        size="lg"
        [flags]="flags"
      />
    </div>
  `,
})
export class PhoneFieldSizes {
  protected readonly flags = flags;
}
