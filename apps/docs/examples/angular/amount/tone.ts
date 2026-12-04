import { Component } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-amount-tone',
  imports: [SlAmount, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <div slInline justify="between" align="baseline">
        <span slText>Revenue against last month</span>
        <data slAmount [value]="18240" currency="USD" signDisplay="exceptZero" goodWhen="up"></data>
      </div>
      <div slInline justify="between" align="baseline">
        <span slText>Shipping costs against last month</span>
        <data
          slAmount
          [value]="3120.4"
          currency="USD"
          signDisplay="exceptZero"
          goodWhen="down"
        ></data>
      </div>
      <div slInline justify="between" align="baseline">
        <span slText>Returns against last month</span>
        <data
          slAmount
          [value]="-940"
          currency="USD"
          signDisplay="exceptZero"
          goodWhen="down"
        ></data>
      </div>
    </div>
  `,
})
export class AmountTone {}
