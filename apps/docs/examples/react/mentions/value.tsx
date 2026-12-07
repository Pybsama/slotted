import { useState } from 'react';

import { parseMentions } from '@slotted/core/mentions';
import { CodeBlock } from '@slotted/react/code-block';
import { Field, FieldLabel } from '@slotted/react/field';
import { Mentions } from '@slotted/react/mentions';
import { Stack } from '@slotted/react/stack';
import { Textarea } from '@slotted/react/textarea';
import { Text } from '@slotted/react/typography';

const team = [
  { id: 'user:12', label: 'Ana Lima', description: 'Accounts payable', avatar: '' },
  { id: 'user:27', label: 'Bruno Costa', description: 'Sales, South region', avatar: '' },
  { id: 'user:33', label: 'Carla Mendes', description: 'Procurement', avatar: '' },
];

export default function MentionsValue() {
  const [value, setValue] = useState(
    'Thanks @[Ana Lima](user:12), please loop in @[Bruno Costa](user:27).',
  );
  const mentioned = parseMentions(value, ['@']).flatMap((part) =>
    part.kind === 'mention' ? [part.id] : [],
  );

  return (
    <Stack gap={3}>
      <Field>
        <FieldLabel>Reply</FieldLabel>
        <Mentions sources={[{ trigger: '@', items: team }]} value={value} onValueChange={setValue}>
          <Textarea rows={3} />
        </Mentions>
      </Field>
      <CodeBlock code={value} language="text" title="value" wrap />
      <Text size="sm" tone="muted">
        Notifies {mentioned.length === 0 ? 'nobody' : mentioned.join(', ')}
      </Text>
    </Stack>
  );
}
