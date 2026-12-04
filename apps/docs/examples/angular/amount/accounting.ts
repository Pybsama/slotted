import { Component } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const LINES = [
  { label: 'Opening balance', value: 18400 },
  { label: 'Supplier credit note', value: -2150.75 },
  { label: 'Closing balance', value: 16249.25 },
];

@Component({
  selector: 'app-amount-accounting',
  imports: [SlAmount, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      @for (line of lines; track line.label) {
        <div slInline justify="between" align="baseline">
          <span slText>{{ line.label }}</span>
          <data slAmount [value]="line.value" currency="USD" currencySign="accounting"></data>
        </div>
      }
    </div>
  `,
})
export class AmountAccounting {
  protected readonly lines = LINES;
}
