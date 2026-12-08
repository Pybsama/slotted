import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import { InlineEdit } from '@slotted/react/inline-edit';
import { NumberField } from '@slotted/react/number-field';
import { TextField } from '@slotted/react/text-field';

export default function InlineEditDetails() {
  return (
    <DescriptionList>
      <DescriptionListItem>
        <DescriptionListTerm>Customer</DescriptionListTerm>
        <DescriptionListDescription>
          <InlineEdit defaultValue="Harbor Street Grocers" label="Customer">
            {(field) => <TextField {...field} />}
          </InlineEdit>
        </DescriptionListDescription>
      </DescriptionListItem>
      <DescriptionListItem>
        <DescriptionListTerm>PO number</DescriptionListTerm>
        <DescriptionListDescription>
          <InlineEdit label="PO number" placeholder="Add a PO number">
            {(field) => <TextField {...field} />}
          </InlineEdit>
        </DescriptionListDescription>
      </DescriptionListItem>
      <DescriptionListItem>
        <DescriptionListTerm>Pallets</DescriptionListTerm>
        <DescriptionListDescription>
          <InlineEdit<number | null> defaultValue={6} label="Pallets">
            {(field) => <NumberField {...field} min={1} />}
          </InlineEdit>
        </DescriptionListDescription>
      </DescriptionListItem>
    </DescriptionList>
  );
}
