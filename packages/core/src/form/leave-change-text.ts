import type { FamilyTranslator } from '../i18n/translator';
import type { FormMessages } from '../i18n/messages/form';
import type { FormChange } from './form-changes';

export interface LeaveChangeText {
  /** Absent for a password, whose earlier value is never shown. */
  before: string | null;
  after: string;
  /** The whole change as a reader hears it. */
  sentence: string;
}

/** The words of one change: values as they read, an empty value named, a toggle said in words. */
export function leaveChangeText(
  change: FormChange,
  t: FamilyTranslator<FormMessages>,
): LeaveChangeText {
  const word = (value: string) => {
    if (change.kind === 'toggle') return value === 'true' ? t('leave.on') : t('leave.off');

    return value === '' ? t('leave.empty') : value;
  };

  if (change.kind === 'secret') {
    return {
      before: null,
      after: t('leave.secret'),
      sentence: `${change.label}: ${t('leave.secret')}`,
    };
  }

  const before = word(change.before);
  const after = word(change.after);

  return { before, after, sentence: t('leave.change', { label: change.label, before, after }) };
}
