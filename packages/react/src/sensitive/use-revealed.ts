import { createControllable } from '@slotted/core/state';
import type { ChangeReason } from '@slotted/core/state';
import { wakeAt } from '@slotted/core/ticker';
import { useEffect, useRef, useState } from 'react';

import { useSensitivePrivacy } from './sensitive-privacy';
import type { SensitiveProps } from './sensitive.types';

type RevealedOptions = Pick<
  SensitiveProps,
  'defaultRevealed' | 'hideAfter' | 'onRevealedChange' | 'revealed'
>;

/**
 * Whether the value is shown, and the request that changes it. The privacy
 * mode sets where a value starts and resets it when it changes; a revealed
 * value hides again `hideAfter` milliseconds later, with the reason `timeout`.
 */
export function useRevealed({
  defaultRevealed,
  hideAfter,
  onRevealedChange,
  revealed,
}: RevealedOptions) {
  const privacy = useSensitivePrivacy();
  const [own, setOwn] = useState(defaultRevealed ?? !privacy.hidden);
  const [mode, setMode] = useState(privacy.hidden);

  if (mode !== privacy.hidden) {
    setMode(privacy.hidden);
    setOwn(!privacy.hidden);
  }

  const current = revealed ?? own;

  function request(next: boolean, reason: ChangeReason, source?: unknown) {
    const state = createControllable<boolean>({
      controlled: revealed,
      initial: current,
      onRequest: (change) => onRevealedChange?.(change.value, change),
    });

    if (state.request(next, reason, source)) setOwn(next);
  }

  const latest = useRef(request);

  latest.current = request;

  useEffect(() => {
    if (!current || hideAfter === null || hideAfter === undefined) return undefined;

    return wakeAt(Date.now() + hideAfter, () => latest.current(false, 'timeout'));
  }, [current, hideAfter]);

  return { revealed: current, request };
}
