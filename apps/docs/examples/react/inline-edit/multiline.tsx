import { InlineEdit } from '@slotted/react/inline-edit';
import { Textarea } from '@slotted/react/textarea';

export default function InlineEditMultiline() {
  return (
    <InlineEdit
      defaultValue={
        'Deliver to the loading bay on Pier Road.\nCall the night manager 30 minutes before arrival.'
      }
      label="Delivery instructions"
      multiline
    >
      {(field) => <Textarea {...field} rows={3} />}
    </InlineEdit>
  );
}
