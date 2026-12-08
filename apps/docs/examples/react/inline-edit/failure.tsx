import { useState } from 'react';
import { InlineEdit } from '@slotted/react/inline-edit';
import { Stack } from '@slotted/react/stack';
import { Switch } from '@slotted/react/switch';
import { TextField } from '@slotted/react/text-field';

const TAKEN = ['Chai', 'Chang', 'Aniseed Syrup'];

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener('abort', () => clearTimeout(timer));
  });

export default function InlineEditFailure() {
  const [offline, setOffline] = useState(false);

  async function saveName(name: string, { signal }: { signal: AbortSignal }) {
    await wait(700, signal);
    if (offline) throw new Error('Catalog service unavailable');
    if (TAKEN.includes(name.trim())) return `${name.trim()} is already in the catalog.`;
  }

  return (
    <Stack gap={4}>
      <InlineEdit defaultValue="Ikura" label="Product name" onCommit={saveName}>
        {(field) => <TextField {...field} />}
      </InlineEdit>
      <Switch checked={offline} onCheckedChange={setOffline}>
        Catalog offline
      </Switch>
    </Stack>
  );
}
