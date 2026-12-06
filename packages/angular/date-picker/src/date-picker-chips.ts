import { chipDay, toISODate } from '@slotted/core/date';
import type { PlainDate } from '@slotted/core/date';
import { createCollapse, leadChipRoom } from '@slotted/core/overflow';
import type { CollapseHandle } from '@slotted/core/overflow';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';

/** A chip's date and the press that asked to take it out. */
export interface DateChipRemoval {
  readonly date: PlainDate;
  readonly event: Event;
}

/**
 * The dates of a set, as the chips `select` draws for its own: in the order
 * of the calendar, each removable, and the ones that do not fit counted in a
 * `+N` chip the collapse measures. It stands on the field's leading slot.
 */
@Component({
  selector: '[slDatePickerChips]',
  standalone: true,
  imports: [SlGlyph, SlIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <span #row data-part="tags" data-part-tags="">
      @for (chip of chips(); track chip.iso) {
        <span
          data-ui="tag"
          data-ui-tag=""
          data-part="root"
          data-part-root=""
          data-size="sm"
          data-variant="soft"
        >
          <span data-part="body" data-part-body="">
            <span data-part="label" data-part-label="">{{ chip.label }}</span>
          </span>
          <button
            type="button"
            data-part="remove"
            data-part-remove=""
            [disabled]="disabled()"
            [attr.aria-label]="removeLabel()(chip.label)"
            (click)="removed.emit({ date: chip.date, event: $event })"
          >
            <span slIcon><svg slGlyph name="x"></svg></span>
          </button>
        </span>
      }
      <span
        #overflow
        data-ui="tag"
        data-ui-tag=""
        data-part="root"
        data-part-root=""
        data-size="sm"
        data-variant="soft"
        data-overflow
        hidden
      >
        <span data-part="body" data-part-body=""
          ><span data-part="label" data-part-label="">+{{ hidden() || 1 }}</span></span
        >
      </span>
    </span>
  `,
})
export class SlDatePickerChips {
  readonly dates = input.required<readonly PlainDate[]>();
  readonly locale = input.required<string>();
  readonly today = input.required<PlainDate>();
  readonly disabled = input(false);
  /** The name of a chip's remove control, given the chip's own words. */
  readonly removeLabel = input.required<(label: string) => string>();
  readonly removed = output<DateChipRemoval>();

  protected readonly hidden = signal(0);
  protected readonly chips = computed(() =>
    this.dates().map((date) => ({
      date,
      iso: toISODate(date),
      label: chipDay(date, this.today(), this.locale()),
    })),
  );

  private readonly row = viewChild.required<ElementRef<HTMLElement>>('row');
  private readonly overflow = viewChild.required<ElementRef<HTMLElement>>('overflow');
  private collapse: CollapseHandle | null = null;

  constructor() {
    effect(() => {
      const row = this.row().nativeElement;
      const trigger = this.overflow().nativeElement;
      untracked(() => {
        this.collapse?.destroy();
        this.collapse = createCollapse(row, {
          collapsible: () => true,
          fixedSize: leadChipRoom,
          onChange: (units) => this.hidden.set(units.length),
          trigger: () => trigger,
          units: () => [...row.querySelectorAll<HTMLElement>(':scope > *:not([data-overflow])')],
        });
      });
    });

    /* A date arriving or leaving changes what there is to fit. */
    effect(() => {
      this.chips();
      untracked(() => this.collapse?.refresh());
    });

    inject(DestroyRef).onDestroy(() => this.collapse?.destroy());
  }
}
