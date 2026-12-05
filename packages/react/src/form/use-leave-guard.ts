import { createLeaveGuard, formChanges, isDirty } from '@slotted/core/form';
import type { FormChange, LeaveAttempt } from '@slotted/core/form';
import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

import type { FormLeaveBlocker, FormSaveOutcome } from './form.types';

interface LeaveGuardOptions {
  formRef: RefObject<HTMLFormElement | null>;
  guard: boolean | FormLeaveBlocker;
  submitting: boolean;
  onDirtyChange: ((dirty: boolean) => void) | undefined;
  /** Submits the form and reports how it ended; absent when the form has no `onSubmit`. */
  save: (() => Promise<FormSaveOutcome>) | undefined;
}

export interface LeaveDialogState {
  open: boolean;
  changes: readonly FormChange[];
  saving: boolean;
  failed: boolean;
  canSave: boolean;
  stay(): void;
  discard(): void;
  save(): void;
}

interface Pending {
  proceed(): void;
  stay(): void;
}

/**
 * The leave guard of a form: the dirty state, the tab prompt, the held
 * navigation of the Navigation API or of a router's blocker, and the three
 * answers of the dialog.
 */
export function useLeaveGuard({
  formRef,
  guard,
  submitting,
  onDirtyChange,
  save,
}: LeaveGuardOptions): LeaveDialogState {
  const [pending, setPending] = useState<Pending | null>(null);
  const [changes, setChanges] = useState<readonly FormChange[]>([]);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const latest = useRef({ submitting, onDirtyChange });
  const enabled = guard !== false;
  const blocker = typeof guard === 'object' ? guard : null;

  latest.current = { submitting, onDirtyChange };

  useDirtyReports(formRef, enabled, latest);

  function hold(next: Pending) {
    const form = formRef.current;

    setChanges(form === null ? [] : formChanges(form));
    setFailed(false);
    setPending(next);
  }

  useEffect(() => {
    const form = formRef.current;

    if (!enabled || form === null) return;

    const leave = createLeaveGuard({
      isDirty: () => !latest.current.submitting && isDirty(form),
      onLeave: (attempt: LeaveAttempt) => hold(attempt),
      navigations: blocker === null,
    });

    return () => leave.destroy();
    // A blocker given or taken away changes who holds navigations.
  }, [enabled, blocker === null]);

  const blocked = (blocker?.state ?? blocker?.status) === 'blocked';

  useEffect(() => {
    if (!blocked || blocker === null) return;

    hold({ proceed: () => blocker.proceed?.(), stay: () => blocker.reset?.() });
  }, [blocked]);

  function answer(way: 'proceed' | 'stay') {
    const current = pending;

    setPending(null);
    setSaving(false);

    if (way === 'proceed') current?.proceed();
    else current?.stay();
  }

  async function saveThenLeave() {
    if (save === undefined || saving) return;

    setSaving(true);
    setFailed(false);

    const outcome = await save();

    if (outcome === 'saved') answer('proceed');
    else if (outcome === 'invalid') answer('stay');
    else {
      setSaving(false);
      setFailed(true);
    }
  }

  return {
    open: pending !== null,
    changes,
    saving,
    failed,
    canSave: save !== undefined,
    stay: () => answer('stay'),
    discard: () => answer('proceed'),
    save: () => void saveThenLeave(),
  };
}

/** Tells the application when the form turns edited and back, on every edit and reset. */
function useDirtyReports(
  formRef: RefObject<HTMLFormElement | null>,
  enabled: boolean,
  latest: RefObject<{ onDirtyChange: ((dirty: boolean) => void) | undefined }>,
) {
  useEffect(() => {
    const form = formRef.current;

    if (!enabled || form === null) return;

    let last = isDirty(form);

    const report = () => {
      const now = isDirty(form);

      if (now === last) return;

      last = now;
      latest.current.onDirtyChange?.(now);
    };
    /* A reset restores the values after its event, so it is read a task later. */
    const onReset = () => setTimeout(report);

    form.addEventListener('input', report);
    form.addEventListener('change', report);
    form.addEventListener('reset', onReset);

    return () => {
      form.removeEventListener('input', report);
      form.removeEventListener('change', report);
      form.removeEventListener('reset', onReset);
    };
  }, [enabled]);
}
