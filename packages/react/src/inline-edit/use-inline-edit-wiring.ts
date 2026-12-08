import { createInlineEdit, focusEditor } from '@slotted/core/inline-edit';
import type { InlineEditDropReason, InlineEditSaveReason } from '@slotted/core/inline-edit';
import { useEffect, useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';

interface WiringOptions {
  root: HTMLDivElement | null;
  editor: HTMLDivElement | null;
  editing: boolean;
  busy: boolean;
  commitOnBlur: boolean;
  /** Set before the editor closes: whether focus goes back to the preview. */
  returnFocus: RefObject<boolean>;
  onSave: (reason: InlineEditSaveReason) => void;
  onDrop: (reason: InlineEditDropReason) => void;
}

/**
 * The open editor's keys, presses and focus, from `@slotted/core/inline-edit`,
 * and focus following the mode: into the editor when it opens, back to the
 * preview when it closes by any way but focus leaving.
 */
export function useInlineEditWiring(options: WiringOptions) {
  const latest = useRef(options);
  latest.current = options;
  const { editing, editor, returnFocus, root } = options;

  useEffect(() => {
    if (!editing || root === null) return;

    const handle = createInlineEdit(root, {
      busy: () => latest.current.busy,
      commitOnBlur: () => latest.current.commitOnBlur,
      onSave: (reason) => latest.current.onSave(reason),
      onDrop: (reason) => latest.current.onDrop(reason),
    });

    return () => handle.destroy();
  }, [editing, root]);

  useLayoutEffect(() => {
    if (editing && editor !== null) focusEditor(editor);
  }, [editing, editor]);

  useLayoutEffect(() => {
    if (editing || !returnFocus.current) return;

    returnFocus.current = false;
    root?.querySelector<HTMLElement>('[data-part="preview"]')?.focus();
  }, [editing, returnFocus, root]);
}
