import { formMessages } from '@slotted/core/i18n';
import type { FormMessages, PartialMessages } from '@slotted/core/i18n';

import { Button } from '../button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../dialog';
import type { DialogChangeRequest } from '../dialog';
import { useMessages } from '../i18n';
import { FormLeaveChange } from './form-leave-change';
import type { LeaveDialogState } from './use-leave-guard';

/** The rows a dialog shows before it sums up the rest. */
const SHOWN = 4;

export interface FormLeaveDialogProps {
  leave: LeaveDialogState;
  messages: PartialMessages<FormMessages> | undefined;
}

/**
 * Asks before leaving unsaved changes: what would be lost, field by field,
 * and three exits. "Keep editing" holds the focus and answers Escape.
 */
export function FormLeaveDialog({ leave, messages }: FormLeaveDialogProps) {
  const t = useMessages(formMessages, messages);
  const shown = leave.changes.slice(0, SHOWN);
  const rest = leave.changes.length - shown.length;

  function handleOpenChange(open: boolean, request: DialogChangeRequest) {
    if (open) return;

    request.cancel();

    if (request.result === 'save') leave.save();
    else if (request.result === 'discard') leave.discard();
    else leave.stay();
  }

  return (
    <AlertDialog open={leave.open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('leave.title')}</DialogTitle>
          <DialogDescription>
            {t('leave.description', { count: leave.changes.length })}
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <ul aria-label={t('leave.changes')} data-part="leave-changes" data-part-leave-changes="">
            {shown.map((change) => (
              <FormLeaveChange change={change} key={change.key} t={t} />
            ))}
            {rest > 0 && (
              <li data-more="" data-part="leave-change" data-part-leave-change="">
                {t('leave.more', { count: rest })}
              </li>
            )}
          </ul>
          <p data-part="leave-error" data-part-leave-error="" role="alert">
            {leave.failed ? t('leave.saveFailed') : null}
          </p>
        </DialogBody>

        <DialogFooter>
          <AlertDialogAction
            value="discard"
            render={(props) => (
              <Button {...props} disabled={leave.saving} tone="danger" variant="ghost">
                {t('leave.discard')}
              </Button>
            )}
          />
          <AlertDialogCancel
            render={(props) => (
              <Button {...props} tone="secondary" variant="outline">
                {t('leave.stay')}
              </Button>
            )}
          />
          {leave.canSave && (
            <AlertDialogAction
              value="save"
              render={(props) => (
                <Button {...props} loading={leave.saving}>
                  {t('leave.save')}
                </Button>
              )}
            />
          )}
        </DialogFooter>
      </DialogContent>
    </AlertDialog>
  );
}
