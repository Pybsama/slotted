import { inlineEditMessages } from '@slotted/core/i18n';
import type { InlineEditMessages } from '@slotted/core/i18n';
import { isEmpty } from '@slotted/core/inline-edit';
import type { ChangeReason } from '@slotted/core/state';
import { useId } from 'react';
import type { MouseEvent, ReactNode } from 'react';

import { useMessages } from '../i18n';
import { Glyph, Icon } from '../icon';

export interface InlineEditPreviewProps<T> {
  value: T;
  label: string;
  placeholder: ReactNode;
  renderValue: ((value: T) => ReactNode) | undefined;
  disabled: boolean;
  readOnly: boolean;
  messages: Partial<InlineEditMessages> | undefined;
  onOpen: (reason: Extract<ChangeReason, 'keyboard' | 'pointer'>, source: MouseEvent) => void;
}

/**
 * The value at rest: a button named "Edit <label>" and described by the
 * value, so a screen reader says what it opens and what it holds. Read-only,
 * it is the same box without the button.
 */
export function InlineEditPreview<T>(props: InlineEditPreviewProps<T>) {
  const { disabled, label, messages, onOpen, placeholder, readOnly, renderValue, value } = props;
  const t = useMessages(inlineEditMessages, messages);
  const valueId = useId();

  const empty = isEmpty(value);
  const shown = empty ? (placeholder ?? t('empty')) : (renderValue?.(value) ?? String(value));
  const content = (
    <>
      <span data-part="value" data-part-value="" id={valueId}>
        {shown}
      </span>
      <span aria-hidden="true" data-part="indicator" data-part-indicator="">
        <Icon>
          <Glyph name="pencil" />
        </Icon>
      </span>
    </>
  );

  if (readOnly) {
    return (
      <div data-empty={empty || undefined} data-part="preview" data-part-preview="">
        {content}
      </div>
    );
  }

  return (
    <button
      aria-describedby={valueId}
      aria-label={t('edit', { label })}
      data-empty={empty || undefined}
      data-part="preview"
      data-part-preview=""
      disabled={disabled}
      onClick={(event) => onOpen(event.detail === 0 ? 'keyboard' : 'pointer', event)}
      type="button"
    >
      {content}
    </button>
  );
}
