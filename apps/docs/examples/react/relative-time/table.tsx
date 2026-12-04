import { RelativeTime } from '@slotted/react/relative-time';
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
import { useSyncExternalStore } from 'react';

const LOADED = Date.now();
/* The server and the hydrating browser draw from one fixed clock; the browser then moves to its own. */
const SERVER_CLOCK = Date.UTC(2026, 0, 1);
const subscribe = () => () => {};
const HOUR = 3_600_000;

export default function RelativeTimeTable() {
  const now = useSyncExternalStore(
    subscribe,
    () => LOADED,
    () => SERVER_CLOCK,
  );

  const ORDERS = [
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

  return (
    <Table columns={4}>
      <TableContent>
        <TableCaption>Open orders</TableCaption>
        <TableHead>
          <TableRow>
            <TableColumnHeader>Order</TableColumnHeader>
            <TableColumnHeader>Customer</TableColumnHeader>
            <TableColumnHeader>Status</TableColumnHeader>
            <TableColumnHeader align="end">Updated</TableColumnHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {ORDERS.map((order) => (
            <TableRow key={order.id} value={order.id}>
              <TableRowHeader text="nowrap">{order.id}</TableRowHeader>
              <TableCell>{order.customer}</TableCell>
              <TableCell>{order.status}</TableCell>
              <TableCell align="end">
                <RelativeTime value={order.updated} format="short" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TableContent>
    </Table>
  );
}
