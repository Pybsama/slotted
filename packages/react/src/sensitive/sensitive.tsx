import '@slotted/styles/sensitive/sensitive.css';

import { sensitiveMessages } from '@slotted/core/i18n';
import { mosaicOffset } from '@slotted/core/sensitive';
import { keyedProps } from '@slotted/core/selector-key';
import type { CSSProperties } from 'react';

import { useMessages } from '../i18n';
import { useSensitiveDefaults } from './sensitive-defaults';
import { SensitiveMask } from './sensitive-mask';
import type { SensitiveProps, SensitiveRootProps } from './sensitive.types';
import { useRevealed } from './use-revealed';

/**
 * A value covered by a mosaic until the reader reveals it. The value keeps
 * its box while hidden, so nothing around it moves; the mosaic over it is
 * the control that reveals it.
 */
export function Sensitive({
  children,
  defaultRevealed,
  hideAfter,
  label,
  messages,
  onRevealedChange,
  render,
  reveal,
  revealed,
  style,
  ...nativeProps
}: SensitiveProps) {
  const defaults = useSensitiveDefaults();
  const t = useMessages(sensitiveMessages, messages);
  const state = useRevealed({
    defaultRevealed,
    hideAfter: hideAfter === undefined ? defaults.hideAfter : hideAfter,
    onRevealedChange,
    revealed,
  });

  const mode = reveal ?? defaults.reveal;
  const offset = { '--slotted-sensitive-offset': mosaicOffset(label) } as CSSProperties;

  const rootProps = keyedProps({
    ...nativeProps,
    children: (
      <>
        <span aria-hidden={state.revealed ? undefined : true} data-part="value" data-part-value="">
          {children}
        </span>
        <SensitiveMask
          label={t('reveal', { label })}
          mode={mode}
          request={state.request}
          revealed={state.revealed}
        />
      </>
    ),
    'data-part': 'root',
    'data-reveal': mode,
    'data-ui': 'sensitive',
    style: { ...offset, ...style },
    ...(state.revealed ? { 'data-revealed': '' } : {}),
  }) as SensitiveRootProps;

  return render === undefined ? <span {...rootProps} /> : render(rootProps);
}
