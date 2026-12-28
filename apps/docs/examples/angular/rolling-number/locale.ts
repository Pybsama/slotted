import { Component, computed, inject, input, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { provideSlotted } from '@slotted/angular/i18n';
import { SlInline } from '@slotted/angular/inline';
import { SlRollingNumber } from '@slotted/angular/rolling-number';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/** A sum in euros written in the language it is given. */
@Component({
  selector: 'app-rolling-number-in-locale',
  imports: [SlRollingNumber],
  providers: [
    provideSlotted(() => {
      const row = inject(RollingNumberInLocale);

      return { locale: computed(() => row.locale()) };
    }),
  ],
  template: `<data slRollingNumber [attr.lang]="locale()" [value]="value()" [format]="eur"></data>`,
})
export class RollingNumberInLocale {
  readonly locale = input.required<string>();
  readonly value = input.required<number>();
  protected readonly eur = { style: 'currency', currency: 'EUR' } as const;
}

/* The same sum in four languages: the digits that roll and the separators are the locale's. */
@Component({
  selector: 'app-rolling-number-locale',
  imports: [RollingNumberInLocale, SlButton, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        @for (locale of locales; track locale) {
          <div slInline justify="between" align="baseline" [gap]="4">
            <span slText tone="muted">{{ locale }}</span>
            <app-rolling-number-in-locale [locale]="locale" [value]="total()" />
          </div>
        }
      </div>

      <div slInline>
        <button slButton type="button" (click)="add()">Add an invoice</button>
      </div>
    </div>
  `,
})
export default class RollingNumberLocale {
  protected readonly locales = ['en-US', 'pt-BR', 'de-DE', 'ar-EG'];
  protected readonly total = signal(1_480.5);

  protected add(): void {
    this.total.update((current) => current + 312.25);
  }
}
