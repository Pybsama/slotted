import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Mentions } from '@slotted/react/mentions';
import { Textarea } from '@slotted/react/textarea';

const team = [
  { id: 'user:12', label: 'Ana Lima', description: 'Accounts payable', avatar: '' },
  { id: 'user:27', label: 'Bruno Costa', description: 'Sales, South region', avatar: '' },
  { id: 'user:33', label: 'Carla Mendes', description: 'Procurement', avatar: '' },
];

const orders = [
  { id: 'order:1042', label: 'NW-1042', description: 'Alfreds Futterkiste · $4,820.00' },
  { id: 'order:1043', label: 'NW-1043', description: 'Ernst Handel · $12,310.50' },
  {
    id: 'order:1047',
    label: 'NW-1047',
    description: 'Quick-Stop Markets · $918.20',
    disabled: true,
  },
  { id: 'order:1051', label: 'NW-1051', description: 'Rattlesnake Canyon · $2,145.00' },
];

export default function MentionsTriggers() {
  return (
    <Field>
      <FieldLabel>Handover note</FieldLabel>
      <Mentions
        sources={[
          { trigger: '@', items: team },
          { trigger: '#', items: orders },
        ]}
      >
        <Textarea rows={4} />
      </Mentions>
      <FieldDescription>
        @ for a person, # for an order. Closed orders cannot be picked.
      </FieldDescription>
    </Field>
  );
}
