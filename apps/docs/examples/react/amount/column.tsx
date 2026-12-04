import { Amount } from '@slotted/react/amount';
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

/* Yen has no cents: alignFraction reserves the separator and two zeros it does not draw. */
const PAYOUTS = [
  { id: 'PO-3301', partner: 'Alfreds Futterkiste', currency: 'EUR', total: 12480.5 },
  { id: 'PO-3302', partner: 'Tokyo Traders', currency: 'JPY', total: 1864000 },
  { id: 'PO-3303', partner: 'QUICK-Stop', currency: 'USD', total: -320.75 },
  { id: 'PO-3304', partner: 'Gulf Provisions', currency: 'BHD', total: 845.125 },
];

export default function AmountColumn() {
  return (
    <Table columns={3}>
      <TableContent>
        <TableCaption>Partner payouts this week</TableCaption>
        <TableHead>
          <TableRow>
            <TableColumnHeader>Payout</TableColumnHeader>
            <TableColumnHeader>Partner</TableColumnHeader>
            <TableColumnHeader numeric>Total</TableColumnHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {PAYOUTS.map((payout) => (
            <TableRow key={payout.id} value={payout.id}>
              <TableRowHeader text="nowrap">{payout.id}</TableRowHeader>
              <TableCell>{payout.partner}</TableCell>
              <TableCell numeric>
                <Amount
                  value={payout.total}
                  currency={payout.currency}
                  currencyDisplay="code"
                  alignFraction={3}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TableContent>
    </Table>
  );
}
