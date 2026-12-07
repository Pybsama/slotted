import type { EmbeddedViewRef, TemplateRef, ViewContainerRef } from '@angular/core';
import { caretRect } from '@slotted/core/caret-rect';
import { keepInView } from '@slotted/core/mentions';
import { createPortalRoot } from '@slotted/core/portal';
import type { PortalRootHandle } from '@slotted/core/portal';
import { createPositioner } from '@slotted/core/positioner';
import type { PositionerHandle } from '@slotted/core/positioner';

/**
 * The list's layer: drawn from the template into a portal while the list is
 * open, placed under the caret of the trigger, and taken down when it closes.
 */
export class MentionsLayer {
  private portal: PortalRootHandle | null = null;
  private view: EmbeddedViewRef<unknown> | null = null;
  private node: HTMLElement | null = null;
  private positioner: PositionerHandle | null = null;
  private start = 0;

  constructor(
    private readonly container: ViewContainerRef,
    private readonly template: () => TemplateRef<unknown>,
  ) {}

  /** Opens the layer if it is closed, then places it under the trigger at `start`. */
  show(textarea: HTMLTextAreaElement, start: number): void {
    this.start = start;
    if (this.node === null) this.build(textarea);

    this.view?.detectChanges();
    void this.positioner?.update();
  }

  /** Scrolls the list alone so the row with `id` shows whole. */
  reveal(id: string): void {
    const content = this.node?.querySelector<HTMLElement>('[data-part="content"]');
    const row = this.node?.querySelector<HTMLElement>(`[id="${id}"]`);
    if (content != null && row != null) keepInView(content, row);
  }

  hide(): void {
    this.positioner?.destroy();
    this.positioner = null;
    this.view?.destroy();
    this.view = null;
    this.node = null;
    this.portal?.release();
    this.portal = null;
  }

  private build(textarea: HTMLTextAreaElement) {
    this.portal = createPortalRoot({ origin: textarea });
    this.view = this.container.createEmbeddedView(this.template());
    this.view.detectChanges();
    this.node =
      this.view.rootNodes.find(
        (node: unknown): node is HTMLElement => node instanceof HTMLElement,
      ) ?? null;
    if (this.node === null) return;

    this.portal.container?.append(this.node);
    const anchor = { getBoundingClientRect: () => caretRect(textarea, this.start) };
    const placed = createPositioner(anchor, this.node, {
      align: 'start',
      boundaryPadding: 8,
      flip: true,
      shift: true,
      side: 'bottom',
      sideOffset: 4,
    });
    this.positioner = placed;
    const node = this.node;
    void placed.update().then(() => {
      if (this.positioner === placed) node.setAttribute('data-open', '');
    });
  }
}
