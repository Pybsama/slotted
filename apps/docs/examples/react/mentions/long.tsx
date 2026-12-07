import type { MentionItem } from '@slotted/core/mentions';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Mentions } from '@slotted/react/mentions';
import { Textarea } from '@slotted/react/textarea';

const warehouses: MentionItem[] = Array.from({ length: 200 }, (_, index) => ({
  id: `site:${index + 1}`,
  label:
    index === 0
      ? 'Distribution Centre San Jose del Valle — Cold Chain and Pharmaceuticals Annex'
      : `Warehouse ${String(index + 1).padStart(3, '0')}`,
  description:
    index === 0
      ? 'Interstate 5, Exit 154, Building 7, Docks 12 to 18, San Jose del Valle, CA'
      : `Aisle ${(index % 24) + 1} · ${(index * 37) % 900} pallets free`,
}));

export default function MentionsLong() {
  return (
    <Field>
      <FieldLabel>Transfer instructions</FieldLabel>
      <Mentions sources={[{ trigger: '@', items: warehouses }]}>
        <Textarea rows={3} />
      </Mentions>
      <FieldDescription>
        Two hundred sites; the first one has the longest name in the network.
      </FieldDescription>
    </Field>
  );
}
