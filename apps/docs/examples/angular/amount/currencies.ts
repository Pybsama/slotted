import { Component } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/* Each currency keeps the minor units ISO 4217 gives it: no cents in yen, three places in dinar. */
const PRICES = [
  { market: 'Brazil', currency: 'BRL', price: 189.9 },
  { market: 'United States', currency: 'USD', price: 34.5 },
  { market: 'Japan', currency: 'JPY', price: 5200 },
  { market: 'Bahrain', currency: 'BHD', price: 13.125 },
  { market: 'Germany', currency: 'EUR', price: 31.9 },
];

@Component({
  selector: 'app-amount-currencies',
  imports: [SlAmount, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      @for (row of prices; track row.currency) {
        <div slInline justify="between" align="baseline">
          <span slText>{{ row.market }}</span>
          <data slAmount [value]="row.price" [currency]="row.currency"></data>
        </div>
      }
    </div>
  `,
})
export class AmountCurrencies {
  protected readonly prices = PRICES;
}
