import { ChipRow } from '../select/select-tags';
import type { useDateSet } from './use-date-set';

export interface DatePickerChipsProps {
  disabled: boolean;
  set: ReturnType<typeof useDateSet>;
}

/**
 * The dates of a set, as the chips `select` draws for its own: in the order
 * of the calendar, each removable, and the ones that do not fit counted in a
 * `+N` chip the collapse measures.
 */
export function DatePickerChips({ disabled, set }: DatePickerChipsProps) {
  return (
    <ChipRow
      disabled={disabled}
      frame={null}
      labelFor={set.labelOf}
      onNarrow={ignoreNarrow}
      onRemove={(iso, event) => set.remove(iso, event.nativeEvent)}
      removeLabel={set.removeLabel}
      values={set.iso}
    />
  );
}

/* A date field is never narrower than a chip and its segments; the gate is not wired. */
function ignoreNarrow() {}
