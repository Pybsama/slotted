import { Component, computed, inject, input } from '@angular/core';
import { provideSlotted } from '@slotted/angular/i18n';
import { SlInline } from '@slotted/angular/inline';
import { SlRelativeTime } from '@slotted/angular/relative-time';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const HOUR = 3_600_000;

/** Three instants written in the language it is given. */
@Component({
  selector: 'app-relative-time-in-locale',
  imports: [SlInline, SlRelativeTime],
  providers: [
    provideSlotted(() => {
      const row = inject(RelativeTimeInLocale);

      return { locale: computed(() => row.locale()) };
    }),
  ],
  template: `
    <div slInline [gap]="3" [attr.lang]="locale()">
      @for (instant of instants(); track instant) {
        <time slRelativeTime [value]="instant"></time>
      }
    </div>
  `,
})
export class RelativeTimeInLocale {
  readonly locale = input.required<string>();
  readonly instants = input.required<readonly number[]>();
}

/* The same three instants in four languages: the words, the digits and "yesterday" are the locale's. */
@Component({
  selector: 'app-relative-time-locale',
  imports: [RelativeTimeInLocale, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      @for (locale of locales; track locale) {
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText tone="muted">{{ locale }}</span>
          <app-relative-time-in-locale [locale]="locale" [instants]="instants" />
        </div>
      }
    </div>
  `,
})
export default class RelativeTimeLocale {
  protected readonly locales = ['en-US', 'pt-BR', 'de-DE', 'ar-EG'];
  protected readonly instants = [
    Date.now() - 3 * HOUR,
    Date.now() - 26 * HOUR,
    Date.now() + 48 * HOUR,
  ];
}
