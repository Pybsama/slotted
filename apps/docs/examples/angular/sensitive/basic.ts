import { Component } from '@angular/core';
import { SlSensitive } from '@slotted/angular/sensitive';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-sensitive-basic',
  imports: [SlSensitive, SlText],
  template: `
    <p slText>Payroll account balance: <span slSensitive label="balance">$48,213.07</span></p>
  `,
})
export class SensitiveBasic {}
