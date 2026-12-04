import { Component } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-amount-basic',
  imports: [SlAmount, SlText],
  template: `
    <p slText>
      Invoice INV-2041 for Ernst Handel comes to
      <data slAmount [value]="3410.25" currency="USD"></data> and is due on March 14.
    </p>
  `,
})
export class AmountBasic {}
