import { Component } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const CHANGES = [
  { label: 'Freight refund', value: 120 },
  { label: 'Card fee', value: -4.35 },
  { label: 'Rounding', value: 0 },
];

@Component({
  selector: 'app-amount-sign',
  imports: [SlAmount, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      @for (change of changes; track change.label) {
        <div slInline justify="between" align="baseline">
          <span slText>{{ change.label }}</span>
          <data slAmount [value]="change.value" currency="USD" signDisplay="exceptZero"></data>
        </div>
      }
    </div>
  `,
})
export class AmountSign {
  protected readonly changes = CHANGES;
}
