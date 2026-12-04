import { Component } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import { provideSlotted } from '@slotted/angular/i18n';
import { SlInline } from '@slotted/angular/inline';
import { SlSensitive } from '@slotted/angular/sensitive';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { PT_BR } from '@slotted/core/i18n/pt-BR';

/** A balance in reais, named in Portuguese. */
@Component({
  selector: 'app-sensitive-in-portuguese',
  imports: [SlAmount, SlSensitive],
  providers: [provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } })],
  template: `
    <span slSensitive lang="pt-BR" label="saldo">
      <data slAmount [value]="1480.5" currency="BRL"></data>
    </span>
  `,
})
class SensitiveInPortuguese {}

/* The mask's name comes from the catalog of the locale in force, registered with it. */
@Component({
  selector: 'app-sensitive-locale',
  imports: [SensitiveInPortuguese, SlAmount, SlInline, SlSensitive, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <div slInline justify="between" align="baseline" [gap]="4">
        <p slText tone="muted">en-US</p>
        <span slSensitive label="balance">
          <data slAmount [value]="1480.5" currency="USD"></data>
        </span>
      </div>
      <div slInline justify="between" align="baseline" [gap]="4">
        <p slText tone="muted">pt-BR</p>
        <app-sensitive-in-portuguese />
      </div>
    </div>
  `,
})
export class SensitiveLocale {}
