import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  input,
  numberAttribute,
  ViewEncapsulation,
} from '@angular/core';

/** The type step and the row height of the wheel. */
export type ScrollWheelSize = 'sm' | 'md' | 'lg';

/**
 * Columns of options that scroll and snap, side by side, the option on the
 * center line of each chosen. The root groups them and draws the band of the
 * center line behind every column and separator, so the row reads as one
 * value.
 */
@Component({
  selector: '[slScrollWheel]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../styles/src/scroll-wheel/scroll-wheel.css',
  template: `
    <div aria-hidden="true" data-part="indicator" data-part-indicator=""></div>
    <ng-content />
  `,
  host: {
    role: 'group',
    'data-ui': 'scroll-wheel',
    'data-ui-scroll-wheel': '',
    'data-part': 'root',
    'data-part-root': '',
    '[attr.data-size]': 'size()',
    '[attr.data-perspective]': "perspective() ? '' : null",
    '[attr.data-disabled]': "disabled() ? '' : null",
    '[style.--slotted-scroll-wheel-rows]': 'rows() ?? null',
  },
})
export class SlScrollWheel {
  readonly size = input<ScrollWheelSize>('md');
  /** How many rows stand in view, the center one included. Odd. Default 5. */
  readonly rows = input<number | undefined, unknown>(undefined, {
    transform: (raw) => (raw === undefined || raw === null ? undefined : numberAttribute(raw)),
  });
  /** Turns each option by its distance from the center line, as on a drum. */
  readonly perspective = input(false, { transform: booleanAttribute });
  /** Disables every column. */
  readonly disabled = input(false, { transform: booleanAttribute });
}
