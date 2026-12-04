import { Component } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-amount-emphasis',
  imports: [SlAmount, SlStack, SlText],
  template: `
    <div slStack [gap]="1">
      <span slText size="sm" tone="muted">Available balance</span>
      <data slAmount [value]="128406.9" currency="USD" size="xl" emphasis="integer"></data>
    </div>
  `,
})
export class AmountEmphasis {}
