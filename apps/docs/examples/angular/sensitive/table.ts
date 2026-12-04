import { Component } from '@angular/core';
import { SlSensitive } from '@slotted/angular/sensitive';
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

const SUPPLIERS = [
  { id: 'exotic', name: 'Exotic Liquids', iban: 'GB33 BUKB 2020 1555 5555 55' },
  { id: 'tokyo', name: 'Tokyo Traders', iban: 'DE89 3704 0044 0532 0130 00' },
  { id: 'pavlova', name: 'Pavlova, Ltd.', iban: 'FR14 2004 1010 0505 0001 3M02 606' },
];

@Component({
  selector: 'app-sensitive-table',
  imports: [
    SlSensitive,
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
    <div slTable [columns]="2">
      <div slTableContent>
        <caption slTableCaption>
          Supplier bank accounts
        </caption>
        <thead slTableHead>
          <tr slTableRow>
            <th slTableColumnHeader>Supplier</th>
            <th slTableColumnHeader>IBAN</th>
          </tr>
        </thead>
        <tbody slTableBody>
          @for (supplier of suppliers; track supplier.id) {
            <tr slTableRow [value]="supplier.id">
              <th slTableRowHeader text="nowrap">{{ supplier.name }}</th>
              <td slTableCell>
                <span slSensitive [label]="'IBAN of ' + supplier.name">{{ supplier.iban }}</span>
              </td>
            </tr>
          }
        </tbody>
      </div>
    </div>
  `,
})
export class SensitiveTable {
  protected readonly suppliers = SUPPLIERS;
}
