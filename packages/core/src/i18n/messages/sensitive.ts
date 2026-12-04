import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `sensitive` writes on its own. */
export interface SensitiveMessages {
  /** The name of the mask; `aria-pressed` says whether the value is shown. */
  readonly reveal: Message<{ label: string }>;
}

export const en: SensitiveMessages = {
  reveal: 'Show {label}',
};

export const sensitiveMessages: MessageFamily<'sensitive', SensitiveMessages> = {
  name: 'sensitive',
  base: en,
};
