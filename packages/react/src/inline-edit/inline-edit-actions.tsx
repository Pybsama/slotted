import { withSelectorKey } from '@slotted/core/selector-key';
import { inlineEditMessages } from '@slotted/core/i18n';
import type { InlineEditMessages } from '@slotted/core/i18n';
import type { MouseEvent } from 'react';

import { IconButton } from '../button';
import { useMessages } from '../i18n';
import { Glyph, Icon } from '../icon';

export interface InlineEditActionsProps {
  busy: boolean;
  messages: Partial<InlineEditMessages> | undefined;
  onConfirm: (event: MouseEvent<HTMLButtonElement>) => void;
  onCancel: (event: MouseEvent<HTMLButtonElement>) => void;
}

/** Save and cancel in a tray under the editor. Save is filled and waits with its own ring. */
export function InlineEditActions({ busy, messages, onCancel, onConfirm }: InlineEditActionsProps) {
  const t = useMessages(inlineEditMessages, messages);

  return (
    <div data-part="actions" data-part-actions="">
      <IconButton
        aria-label={t('confirm')}
        loading={busy}
        onClick={onConfirm}
        render={(button) => <button {...withSelectorKey(button, 'part', 'confirm')} />}
        size="sm"
        tone="accent"
        variant="solid"
      >
        <Icon>
          <Glyph name="check" />
        </Icon>
      </IconButton>
      <IconButton
        aria-label={t('cancel')}
        disabled={busy}
        onClick={onCancel}
        render={(button) => <button {...withSelectorKey(button, 'part', 'cancel')} />}
        size="sm"
        tone="secondary"
        variant="ghost"
      >
        <Icon>
          <Glyph name="x" />
        </Icon>
      </IconButton>
    </div>
  );
}
