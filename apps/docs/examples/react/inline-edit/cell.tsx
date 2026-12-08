import { InlineEdit } from '@slotted/react/inline-edit';
import {
  Table,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableContent,
  TableHead,
  TableRow,
  TableRowHeader,
} from '@slotted/react/table';
import { TextField } from '@slotted/react/text-field';

const LINES = [
  { sku: 'PRD-0412', product: 'Chai', note: 'Seasonal blend' },
  { sku: 'PRD-0413', product: 'Chang', note: '' },
  { sku: 'PRD-0414', product: 'Aniseed Syrup', note: 'Glass bottles, fragile' },
];

export default function InlineEditCell() {
  return (
    <Table columns={3}>
      <TableContent aria-label="Receiving notes">
        <TableHead>
          <TableRow>
            <TableColumnHeader>SKU</TableColumnHeader>
            <TableColumnHeader>Product</TableColumnHeader>
            <TableColumnHeader>Note</TableColumnHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {LINES.map((line) => (
            <TableRow key={line.sku} value={line.sku}>
              <TableRowHeader text="nowrap">{line.sku}</TableRowHeader>
              <TableCell>{line.product}</TableCell>
              <TableCell>
                <InlineEdit
                  defaultValue={line.note}
                  label={`Note for ${line.sku}`}
                  placeholder="Add a note"
                  size="sm"
                >
                  {(field) => <TextField {...field} variant="plain" />}
                </InlineEdit>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TableContent>
    </Table>
  );
}
