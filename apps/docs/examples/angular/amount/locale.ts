import { Component, computed, inject, input } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import { provideSlotted } from '@slotted/angular/i18n';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/* One order total in four storefronts: the locale decides the separators and the currency side. */
const STOREFRONTS = [
  { locale: 'en-US', label: 'United States', currency: 'USD' },
  { locale: 'pt-BR', label: 'Brazil', currency: 'BRL' },
  { locale: 'de-DE', label: 'Germany', currency: 'EUR' },
  { locale: 'ar-EG', label: 'Egypt', currency: 'EGP' },
];

/** A storefront formats in the language it is given. */
@Component({
  selector: 'app-amount-storefront',
  imports: [SlAmount],
  providers: [
    provideSlotted(() => {
      const store = inject(AmountStorefront);

      return { locale: computed(() => store.locale()) };
    }),
  ],
  template: `<data slAmount [value]="-1234.5" [currency]="currency()"></data>`,
})
export class AmountStorefront {
  readonly locale = input.required<string>();
  readonly currency = input.required<string>();
}

@Component({
  selector: 'app-amount-locale',
  imports: [AmountStorefront, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      @for (store of storefronts; track store.locale) {
        <div slInline justify="between" align="baseline">
          <span slText>{{ store.label }}</span>
          <app-amount-storefront
            [locale]="store.locale"
            [attr.lang]="store.locale"
            [currency]="store.currency"
          ></app-amount-storefront>
        </div>
      }
    </div>
  `,
})
export default class AmountLocale {
  protected readonly storefronts = STOREFRONTS;
}
