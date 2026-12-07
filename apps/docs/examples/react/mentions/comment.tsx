import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Mentions } from '@slotted/react/mentions';
import { Textarea } from '@slotted/react/textarea';

const team = [
  { id: 'user:12', label: 'Ana Lima', description: 'Accounts payable', avatar: '' },
  { id: 'user:18', label: 'Andrea Santos', description: 'Treasury', avatar: '' },
  { id: 'user:21', label: 'Anita Duarte', description: 'Logistics', avatar: '' },
  { id: 'user:27', label: 'Bruno Costa', description: 'Sales, South region', avatar: '' },
  { id: 'user:33', label: 'Carla Mendes', description: 'Procurement', avatar: '' },
];

export default function MentionsComment() {
  return (
    <Field>
      <FieldLabel>Comment on invoice NW-1042</FieldLabel>
      <Mentions
        defaultValue="@[Carla Mendes](user:33) the freight line is billed twice. "
        sources={[{ trigger: '@', items: team }]}
      >
        <Textarea rows={4} />
      </Mentions>
      <FieldDescription>
        Type @ to mention a teammate; Backspace after a name removes it.
      </FieldDescription>
    </Field>
  );
}
