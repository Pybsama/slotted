import { Field, FieldLabel } from '@slotted/react/field';
import { Mentions } from '@slotted/react/mentions';
import { Stack } from '@slotted/react/stack';
import { Textarea } from '@slotted/react/textarea';

const team = [
  { id: 'user:12', label: 'Ana Lima', avatar: '' },
  { id: 'user:33', label: 'Carla Mendes', avatar: '' },
];

const note = 'Approved by @[Ana Lima](user:12); @[Carla Mendes](user:33) books the carrier.';

export default function MentionsStates() {
  return (
    <Stack gap={4}>
      <Field readOnly>
        <FieldLabel>Approval note</FieldLabel>
        <Mentions defaultValue={note} sources={[{ trigger: '@', items: team }]}>
          <Textarea rows={2} />
        </Mentions>
      </Field>
      <Field disabled>
        <FieldLabel>Archived note</FieldLabel>
        <Mentions defaultValue={note} sources={[{ trigger: '@', items: team }]}>
          <Textarea rows={2} />
        </Mentions>
      </Field>
    </Stack>
  );
}
