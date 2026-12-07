import { useMemo, useState } from 'react';

import type { MentionItem } from '@slotted/core/mentions';
import { filterMentions } from '@slotted/core/mentions';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Mentions } from '@slotted/react/mentions';
import { Stack } from '@slotted/react/stack';
import { Switch } from '@slotted/react/switch';
import { Textarea } from '@slotted/react/textarea';

const first = ['Ana', 'Bruno', 'Carla', 'Diego', 'Elisa', 'Fábio', 'Gabriela', 'Hugo'];
const last = ['Lima', 'Costa', 'Mendes', 'Rocha', 'Teixeira'];
const directory: MentionItem[] = first.flatMap((given, row) =>
  last.map((family, column) => ({
    id: `user:${row * 10 + column}`,
    label: `${given} ${family}`,
    description: `Branch ${((row + column) % 6) + 1} · ext. ${4100 + row * 10 + column}`,
    avatar: '',
  })),
);

export default function MentionsAsync() {
  const [offline, setOffline] = useState(false);
  const sources = useMemo(
    () => [
      {
        trigger: '@',
        search: (query: string, { signal }: { signal: AbortSignal }) =>
          new Promise<MentionItem[]>((resolve, reject) => {
            const timer = setTimeout(() => {
              if (offline) reject(new Error('The directory is offline'));
              else resolve(filterMentions(directory, query).slice(0, 8));
            }, 700);
            signal.addEventListener('abort', () => clearTimeout(timer));
          }),
      },
    ],
    [offline],
  );

  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Escalation</FieldLabel>
        <Mentions sources={sources}>
          <Textarea rows={3} />
        </Mentions>
        <FieldDescription>
          Each query asks the company directory, which answers in 700 ms.
        </FieldDescription>
      </Field>
      <Switch checked={offline} onCheckedChange={setOffline}>
        Directory offline
      </Switch>
    </Stack>
  );
}
