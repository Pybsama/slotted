import { Component } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import {
  SlTable,
  SlTableBody,
  SlTableCaption,
  SlTableCell,
  SlTableColumnHeader,
  SlTableContent,
  SlTableHead,
  SlTableRow,
  SlTableRowHeader,
} from '@slotted/angular/table';

/* Yen has no cents: alignFraction reserves the separator and the zeros it does not draw. */
const PAYOUTS = [
  { id: 'PO-3301', partner: 'Alfreds Futterkiste', currency: 'EUR', total: 12480.5 },
  { id: 'PO-3302', partner: 'Tokyo Traders', currency: 'JPY', total: 1864000 },
  { id: 'PO-3303', partner: 'QUICK-Stop', currency: 'USD', total: -320.75 },
  { id: 'PO-3304', partner: 'Gulf Provisions', currency: 'BHD', total: 845.125 },
];

@Component({
  selector: 'app-amount-column',
  imports: [
    SlAmount,
    SlTable,
    SlTableBody,
    SlTableCaption,
    SlTableCell,
    SlTableColumnHeader,
    SlTableContent,
    SlTableHead,
    SlTableRow,
    SlTableRowHeader,
  ],
  template: `
    <div slTable [columns]="3">
      <div slTableContent>
        <caption slTableCaption>
          Partner payouts this week
        </caption>
        <thead slTableHead>
          <tr slTableRow>
            <th slTableColumnHeader>Payout</th>
            <th slTableColumnHeader>Partner</th>
            <th slTableColumnHeader numeric>Total</th>
          </tr>
        </thead>
        <tbody slTableBody>
          @for (payout of payouts; track payout.id) {
            <tr slTableRow [value]="payout.id">
              <th slTableRowHeader text="nowrap">{{ payout.id }}</th>
              <td slTableCell>{{ payout.partner }}</td>
              <td slTableCell numeric>
                <data
                  slAmount
                  [value]="payout.total"
                  [currency]="payout.currency"
                  currencyDisplay="code"
                  [alignFraction]="3"
                ></data>
              </td>
            </tr>
          }
        </tbody>
      </div>
    </div>
  `,
})
export class AmountColumn {
  protected readonly payouts = PAYOUTS;
}
