import { InlineEdit } from '@slotted/react/inline-edit';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@slotted/react/select';
import type { SelectSelection } from '@slotted/react/select';

const CARRIERS = [
  { value: 'kestrel', label: 'Kestrel Freight' },
  { value: 'bluewater', label: 'Bluewater Logistics' },
  { value: 'northline', label: 'Northline Express' },
];

const carrierName = (value: SelectSelection) =>
  CARRIERS.find((carrier) => carrier.value === value)?.label ?? '';

export default function InlineEditSelect() {
  return (
    <InlineEdit<SelectSelection> defaultValue="kestrel" label="Carrier" renderValue={carrierName}>
      {({ invalid, onValueChange, size, value, ...named }) => (
        <Select invalid={invalid} onValueChange={onValueChange} size={size} value={value}>
          <SelectTrigger {...named}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CARRIERS.map((carrier) => (
              <SelectItem key={carrier.value} value={carrier.value}>
                {carrier.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </InlineEdit>
  );
}
