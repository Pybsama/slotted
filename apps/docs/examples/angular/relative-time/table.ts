import { Component } from '@angular/core';
import { SlRelativeTime } from '@slotted/angular/relative-time';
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

const HOUR = 3_600_000;

function orders(now: number) {
  return [
    { id: 'SO-10431', customer: 'QUICK-Stop', status: 'Placed', updated: now - 6 * 60_000 },
    { id: 'SO-10430', customer: 'Ernst Handel', status: 'Picking', updated: now - 3 * HOUR },
    { id: 'SO-10428', customer: "Bon app'", status: 'Shipped', updated: now - 30 * HOUR },
    {
      id: 'SO-10421',
      customer: 'Folk och fä HB',
      status: 'Delivered',
      updated: now - 12 * 24 * HOUR,
    },
  ];
}

@Component({
  selector: 'app-relative-time-table',
  imports: [
    SlRelativeTime,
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
    <div slTable [columns]="4">
      <div slTableContent>
        <caption slTableCaption>
          Open orders
        </caption>
        <thead slTableHead>
          <tr slTableRow>
            <th slTableColumnHeader>Order</th>
            <th slTableColumnHeader>Customer</th>
            <th slTableColumnHeader>Status</th>
            <th slTableColumnHeader align="end">Updated</th>
          </tr>
        </thead>
        <tbody slTableBody>
          @for (order of orders; track order.id) {
            <tr slTableRow [value]="order.id">
              <th slTableRowHeader text="nowrap">{{ order.id }}</th>
              <td slTableCell>{{ order.customer }}</td>
              <td slTableCell>{{ order.status }}</td>
              <td slTableCell align="end">
                <time slRelativeTime [value]="order.updated" format="short"></time>
              </td>
            </tr>
          }
        </tbody>
      </div>
    </div>
  `,
})
export class RelativeTimeTable {
  protected readonly orders = orders(Date.now());
}
