import { Field, FieldLabel } from '@slotted/react/field';
import { Mentions } from '@slotted/react/mentions';
import { Textarea } from '@slotted/react/textarea';

const team = [
  { id: 'user:51', label: 'Layla Haddad', description: 'Dubai branch', avatar: '' },
  { id: 'user:52', label: 'Omar Nasser', description: 'Cairo branch', avatar: '' },
  { id: 'user:53', label: 'Yara Khoury', description: 'Beirut branch', avatar: '' },
];

export default function MentionsRtl() {
  return (
    <div dir="rtl">
      <Field>
        <FieldLabel>Branch note</FieldLabel>
        <Mentions
          defaultValue="@[Omar Nasser](user:52) confirms the Cairo stock count. "
          sources={[{ trigger: '@', items: team }]}
        >
          <Textarea dir="auto" rows={3} />
        </Mentions>
      </Field>
    </div>
  );
}
