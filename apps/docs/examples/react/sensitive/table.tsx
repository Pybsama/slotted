import { Sensitive } from '@slotted/react/sensitive';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableColumnHeader,
  TableContent,
  TableHead,
  TableRow,
  TableRowHeader,
} from '@slotted/react/table';

const SUPPLIERS = [
  { id: 'exotic', name: 'Exotic Liquids', iban: 'GB33 BUKB 2020 1555 5555 55' },
  { id: 'tokyo', name: 'Tokyo Traders', iban: 'DE89 3704 0044 0532 0130 00' },
  { id: 'pavlova', name: 'Pavlova, Ltd.', iban: 'FR14 2004 1010 0505 0001 3M02 606' },
];

export default function SensitiveTable() {
  return (
    <Table columns={2}>
      <TableContent>
        <TableCaption>Supplier bank accounts</TableCaption>
        <TableHead>
          <TableRow>
            <TableColumnHeader>Supplier</TableColumnHeader>
            <TableColumnHeader>IBAN</TableColumnHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {SUPPLIERS.map((supplier) => (
            <TableRow key={supplier.id} value={supplier.id}>
              <TableRowHeader text="nowrap">{supplier.name}</TableRowHeader>
              <TableCell>
                <Sensitive label={`IBAN of ${supplier.name}`}>{supplier.iban}</Sensitive>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TableContent>
    </Table>
  );
}
