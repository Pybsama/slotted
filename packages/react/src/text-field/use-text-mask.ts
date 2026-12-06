import { createMask, createMaskGuide } from '@slotted/core/mask';
import type { TextMask } from '@slotted/core/mask';
import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';

interface TextMaskOptions {
  readonly guideRef: RefObject<HTMLSpanElement | null>;
  readonly inputRef: RefObject<HTMLInputElement | null>;
  readonly mask: TextMask | undefined;
  /** The value the control is told to show, formatted; `undefined` uncontrolled. */
  readonly shown: string | undefined;
}

/**
 * Puts the mask and its guide on the input. The engine writes the element's
 * value itself, which React's change tracking does not see, so a refused
 * controlled value is written back after the render.
 */
export function useTextMask({ guideRef, inputRef, mask, shown }: TextMaskOptions) {
  useLayoutEffect(() => {
    const input = inputRef.current;
    if (mask === undefined || input === null) return;

    const engine = createMask(input, mask);
    const guide = guideRef.current === null ? null : createMaskGuide(input, guideRef.current, mask);

    return () => {
      engine.destroy();
      guide?.destroy();
    };
  }, [guideRef, inputRef, mask]);

  useLayoutEffect(() => {
    const input = inputRef.current;
    if (mask === undefined || shown === undefined || input === null) return;
    if (input.value !== shown) input.value = shown;
  });
}
