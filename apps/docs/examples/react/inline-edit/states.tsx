import { InlineEdit } from '@slotted/react/inline-edit';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';

export default function InlineEditStates() {
  return (
    <Stack gap={4}>
      <InlineEdit label="Contact">{(field) => <TextField {...field} />}</InlineEdit>
      <InlineEdit defaultEditing defaultValue="Dock 4" label="Dock">
        {(field) => <TextField {...field} />}
      </InlineEdit>
      <InlineEdit defaultValue="Approved by finance" disabled label="Status">
        {(field) => <TextField {...field} />}
      </InlineEdit>
      <InlineEdit defaultValue="SO-10482" label="Order" readOnly>
        {(field) => <TextField {...field} />}
      </InlineEdit>
    </Stack>
  );
}
