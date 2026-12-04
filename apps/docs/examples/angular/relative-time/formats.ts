import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlRelativeTime } from '@slotted/angular/relative-time';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-relative-time-formats',
  imports: [SlInline, SlRelativeTime, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      @for (format of formats; track format) {
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText tone="muted">{{ format }}</span>
          <time slRelativeTime [value]="synced" [format]="format"></time>
        </div>
      }
    </div>
  `,
})
export class RelativeTimeFormats {
  protected readonly synced = Date.now() - 3 * 3_600_000 - 20 * 60_000;
  protected readonly formats = ['long', 'short', 'narrow'] as const;
}
