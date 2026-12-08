import { InlineEdit } from '@slotted/react/inline-edit';
import { TextField } from '@slotted/react/text-field';

export default function InlineEditTitle() {
  return (
    <InlineEdit defaultValue="Q3 replenishment plan" label="Plan name" size="lg">
      {(field) => <TextField {...field} />}
    </InlineEdit>
  );
}
