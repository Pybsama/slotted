import { Component } from '@angular/core';
import { provideAmountDefaults, SlAmount } from '@slotted/angular/amount';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/* The application keeps its books in BRL cents; every sum below states only its value. */
@Component({
  selector: 'app-amount-defaults',
  imports: [SlAmount, SlInline, SlStack, SlText],
  providers: [provideAmountDefaults({ currency: 'BRL', unit: 'minor', emphasis: 'integer' })],
  template: `
    <div slStack [gap]="2">
      <div slInline justify="between" align="baseline">
        <span slText>Subtotal</span>
        <data slAmount [value]="124000"></data>
      </div>
      <div slInline justify="between" align="baseline">
        <span slText>Freight</span>
        <data slAmount [value]="3890"></data>
      </div>
      <div slInline justify="between" align="baseline">
        <span slText weight="semibold">Total</span>
        <data slAmount [value]="127890" size="lg"></data>
      </div>
    </div>
  `,
})
export class AmountDefaults {}
