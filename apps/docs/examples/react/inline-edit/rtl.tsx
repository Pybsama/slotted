import { InlineEdit } from '@slotted/react/inline-edit';
import { TextField } from '@slotted/react/text-field';

export default function InlineEditRtl() {
  return (
    <div dir="rtl">
      <InlineEdit defaultValue="Dubai branch, Jebel Ali warehouse" label="Branch">
        {(field) => <TextField {...field} />}
      </InlineEdit>
    </div>
  );
}
