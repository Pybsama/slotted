import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';

import { injectLocale } from '@slotted/angular/i18n';
import { createRoller, formatRollingNumber } from '@slotted/core/rolling-number';
import type { RollingTrend } from '@slotted/core/rolling-number';

import { injectRollingNumberDefaults } from './rolling-number-defaults';

/**
 * A number whose changed digits roll to the new value, on the page's own
 * `data` element. Each digit keeps its column by its place, so a digit that
 * did not change stays still. The final number is clipped from view for the
 * ear and for a copy; the columns are hidden from both. Projected content is
 * the placeholder drawn when `value` is `null`.
 */
@Component({
  selector: 'data[slRollingNumber]',
  standalone: true,
  exportAs: 'slRollingNumber',
  template: `
    @if (display(); as shown) {
      <span data-part="text" data-part-text="">{{ shown.text }}</span>
      <span aria-hidden="true" data-part="number" data-part-number="">
        @for (part of shown.parts; track part.key) {
          @if (part.type === 'digit') {
            <span
              data-part="digit"
              data-part-digit=""
              [attr.data-key]="part.key"
              [attr.data-digit]="part.digit"
              [attr.data-glyph]="shown.digits[part.digit]"
              ><span data-part="strip" data-part-strip="">
                @for (glyph of cells(); track $index) {
                  <span>{{ glyph }}</span>
                }
              </span></span
            >
          } @else {
            <span data-part="symbol" data-part-symbol="">{{ part.text }}</span>
          }
        }
      </span>
    } @else {
      <ng-content></ng-content>
    }
  `,
  styleUrl: '../../../styles/src/rolling-number/rolling-number.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    'data-ui': 'rolling-number',
    'data-ui-rolling-number': '',
    'data-part': 'root',
    'data-part-root': '',
    '[attr.value]': 'display() ? value() : null',
    '[attr.data-trend]': 'resolvedTrend()',
  },
})
export class SlRollingNumber {
  /** The number. `null` draws the projected placeholder. */
  readonly value = input.required<number | null>();
  /** The options of `Intl.NumberFormat`: a currency, a percent, the fraction digits. */
  readonly format = input<Intl.NumberFormatOptions | undefined>(undefined);
  /** The direction the digits roll: by the sign of the change, or always one way. */
  readonly trend = input<RollingTrend | undefined>(undefined);
  /** `false` replaces the digits without rolling them. */
  readonly animated = input<boolean | undefined>(undefined);

  protected readonly defaults = injectRollingNumberDefaults();
  private readonly locale = injectLocale();

  protected readonly resolvedTrend = computed(() => this.trend() ?? this.defaults.trend);

  protected readonly display = computed(() => {
    const value = this.value();

    if (value === null) return null;

    return formatRollingNumber({
      value,
      locale: this.locale(),
      format: this.format() ?? this.defaults.format,
    });
  });

  /** The strip of a column: the locale's ten digits, twice. */
  protected readonly cells = computed(() => {
    const digits = this.display()?.digits ?? [];

    return [...digits, ...digits];
  });

  constructor() {
    const roller = createRoller(inject(ElementRef).nativeElement);

    inject(DestroyRef).onDestroy(() => roller.stop());

    afterRenderEffect(() => {
      const value = this.value();

      if (this.display() === null || value === null) return;

      roller.update(value, this.resolvedTrend(), this.animated() ?? this.defaults.animated);
    });
  }
}
