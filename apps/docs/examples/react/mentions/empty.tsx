import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Mentions } from '@slotted/react/mentions';
import { Textarea } from '@slotted/react/textarea';

const approvers = [
  { id: 'user:12', label: 'Ana Lima', description: 'Up to $10,000', avatar: '' },
  { id: 'user:40', label: 'Rui Fonseca', description: 'Up to $50,000', avatar: '' },
];

export default function MentionsEmpty() {
  return (
    <Field>
      <FieldLabel>Request approval</FieldLabel>
      <Mentions sources={[{ trigger: '@', items: approvers }]}>
        <Textarea rows={3} />
      </Mentions>
      <FieldDescription>
        Only two people approve purchases. Type @zed to see a query with no match.
      </FieldDescription>
    </Field>
  );
}
