import { leaveChangeText } from '@slotted/core/form';
import type { FormChange } from '@slotted/core/form';
import type { FamilyTranslator, FormMessages } from '@slotted/core/i18n';

export interface FormLeaveChangeProps {
  change: FormChange;
  t: FamilyTranslator<FormMessages>;
}

/** One unsaved change: the field on the start side, what it was and what it is on the end side. */
export function FormLeaveChange({ change, t }: FormLeaveChangeProps) {
  const text = leaveChangeText(change, t);

  return (
    <li aria-label={text.sentence} data-part="leave-change" data-part-leave-change="">
      <span aria-hidden="true" data-leave-label="" title={change.label}>
        {change.label}
      </span>
      <span aria-hidden="true" data-leave-values="">
        {text.before !== null && (
          <del data-empty={change.before === '' ? '' : undefined} title={text.before}>
            {text.before}
          </del>
        )}
        {text.before !== null && <span data-leave-arrow="">→</span>}
        <ins data-empty={change.after === '' ? '' : undefined} title={text.after}>
          {text.after}
        </ins>
      </span>
    </li>
  );
}
