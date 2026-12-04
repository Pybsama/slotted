import { Component } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/* The ledger stores integers of the minor unit, so no sum goes through a float. */
const ENTRIES = [
  { label: 'Order SO-10421', cents: 124000, currency: 'BRL' },
  { label: 'Order SO-10422', cents: 86050, currency: 'BRL' },
  { label: 'Tokyo pop-up', cents: 52000, currency: 'JPY' },
];

@Component({
  selector: 'app-amount-unit',
  imports: [SlAmount, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      @for (entry of entries; track entry.label) {
        <div slInline justify="between" align="baseline">
          <span slText>{{ entry.label }}</span>
          <data slAmount [value]="entry.cents" unit="minor" [currency]="entry.currency"></data>
        </div>
      }
    </div>
  `,
})
export class AmountUnit {
  protected readonly entries = ENTRIES;
}
