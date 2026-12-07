import { createMentions } from '@slotted/core/mentions';
import type {
  MentionItem,
  MentionSource,
  MentionsHandle,
  MentionsState,
} from '@slotted/core/mentions';
import { createControllable } from '@slotted/core/state';
import type { ChangeReason, ChangeRequest } from '@slotted/core/state';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

interface MentionsOptions<T extends MentionItem> {
  readonly root: HTMLElement | null;
  readonly highlight: HTMLElement | null;
  readonly listId: string;
  readonly sources: readonly MentionSource<T>[];
  readonly value: string | undefined;
  readonly defaultValue: string | undefined;
  readonly onValueChange: ((value: string, request: ChangeRequest<string>) => void) | undefined;
}

const CLOSED: MentionsState<never> = {
  open: false,
  status: 'idle',
  trigger: undefined,
  query: '',
  start: -1,
  items: [],
  active: -1,
  anchor: null,
};

/**
 * Attaches the core controller to the textarea the root holds, and keeps
 * the value: owned here, or by the consumer through `value`.
 */
export function useMentions<T extends MentionItem>(options: MentionsOptions<T>) {
  const { root, highlight, listId, sources, value } = options;
  const [state, setState] = useState<MentionsState<T>>(CLOSED);
  const [ownValue, setOwnValue] = useState(options.defaultValue ?? '');
  const [textarea, setTextarea] = useState<HTMLTextAreaElement | null>(null);
  const [locked, setLocked] = useState({ disabled: false, readOnly: false });
  const handle = useRef<MentionsHandle<T> | null>(null);
  const latest = useRef(options);
  latest.current = options;
  const held = useRef(value ?? ownValue);
  held.current = value ?? ownValue;

  /* The textarea is the consumer's child; it is found after each render, since the child may change. */
  useLayoutEffect(() => {
    const found = root?.querySelector('textarea') ?? null;
    if (found !== textarea) setTextarea(found);
  });

  useLayoutEffect(() => {
    if (textarea === null || highlight === null) return;

    const controller = createMentions<T>(textarea, {
      sources: latest.current.sources,
      value: latest.current.value ?? latest.current.defaultValue,
      listId,
      highlight,
      onStateChange: setState,
      onValueChange: (next, reason) => requestValue(next, reason, textarea),
    });
    handle.current = controller;

    return () => {
      controller.destroy();
      handle.current = null;
      setState(CLOSED);
    };
  }, [highlight, listId, textarea]);

  useEffect(() => {
    handle.current?.setSources(sources);
  }, [sources]);

  useLayoutEffect(() => {
    if (value !== undefined) handle.current?.setValue(value);
  }, [value]);

  /* The root mirrors the textarea's disabled and read-only states, which the consumer sets on it. */
  useEffect(() => {
    if (textarea === null) return;

    const read = () =>
      setLocked((held) =>
        held.disabled === textarea.disabled && held.readOnly === textarea.readOnly
          ? held
          : { disabled: textarea.disabled, readOnly: textarea.readOnly },
      );
    read();
    const observer = new MutationObserver(read);
    observer.observe(textarea, { attributes: true, attributeFilter: ['disabled', 'readonly'] });

    return () => observer.disconnect();
  }, [textarea]);

  function requestValue(next: string, reason: ChangeReason, source: unknown) {
    const controllable = createControllable<string>({
      controlled: latest.current.value,
      initial: held.current,
      onRequest: (request) => latest.current.onValueChange?.(request.value, request),
    });
    if (controllable.request(next, reason, source)) {
      held.current = next;
      setOwnValue(next);
    }
  }

  return {
    state,
    handle,
    textarea,
    locked,
    held: value ?? ownValue,
  };
}
