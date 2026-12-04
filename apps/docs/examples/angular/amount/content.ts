import { Component } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-amount-content',
  imports: [SlAmount, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <div slInline justify="between" align="baseline">
        <span slText>Group consolidated revenue</span>
        <data slAmount [value]="987654321012.34" currency="USD"></data>
      </div>
      <div slInline justify="between" align="baseline">
        <span slText>Unit price of a fastener</span>
        <data slAmount [value]="0.0042" currency="USD" [fractionDigits]="4"></data>
      </div>
      <div slInline justify="between" align="baseline">
        <span slText>Refund not yet issued</span>
        <data slAmount [value]="null" currency="USD">—</data>
      </div>
    </div>
  `,
})
export class AmountContent {}
