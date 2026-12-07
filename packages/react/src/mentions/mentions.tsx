import '@slotted/styles/mentions/mentions.css';

import { mentionsMessages } from '@slotted/core/i18n';
import type { MentionItem } from '@slotted/core/mentions';
import { useCallback, useId, useMemo, useState } from 'react';

import { useMessages } from '../i18n';
import { MentionsList } from './mentions-list';
import type { MentionsProps } from './mentions.types';
import { useMentions } from './use-mentions';

/**
 * Names picked at the caret of the textarea it wraps. The textarea stays the
 * consumer's; the family draws the mentions over its text and the list at
 * the caret, and holds the value with each mention as `@[label](id)`.
 */
export function Mentions<T extends MentionItem = MentionItem>(props: MentionsProps<T>) {
  const {
    children,
    defaultValue,
    messages,
    name,
    onValueChange,
    ref,
    renderItem,
    sources,
    value,
    ...rest
  } = props;
  const t = useMessages(mentionsMessages, messages);
  const listId = useId();
  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const [highlight, setHighlight] = useState<HTMLDivElement | null>(null);
  const mentions = useMentions<T>({
    root,
    highlight,
    listId,
    sources,
    value,
    defaultValue,
    onValueChange,
  });
  const { state } = mentions;

  const words = useMemo(
    () => ({
      suggestions: t('suggestions'),
      empty: t('empty', { query: state.query }),
      error: t('error'),
      retry: t('retry'),
      results: (count: number) => t('results', { count }),
    }),
    [t, state.query],
  );

  const attachRoot = useCallback(
    (node: HTMLDivElement | null) => {
      setRoot(node);
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  return (
    <div
      {...rest}
      data-disabled={mentions.locked.disabled || undefined}
      data-loading={state.status === 'loading' || undefined}
      data-open={state.open || undefined}
      data-part="root"
      data-part-root=""
      data-readonly={mentions.locked.readOnly || undefined}
      data-ui="mentions"
      data-ui-mentions=""
      ref={attachRoot}
    >
      {children}
      <div aria-hidden="true" data-part="highlight" data-part-highlight="" ref={setHighlight} />
      {name !== undefined && <input name={name} type="hidden" value={mentions.held} />}

      <MentionsList
        handle={mentions.handle}
        listId={listId}
        renderItem={renderItem}
        state={state}
        textarea={mentions.textarea}
        words={words}
      />
    </div>
  );
}
