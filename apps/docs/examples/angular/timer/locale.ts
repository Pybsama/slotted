import { Component } from '@angular/core';
import { provideSlotted } from '@slotted/angular/i18n';
import { SlStack } from '@slotted/angular/stack';
import { SlTimer } from '@slotted/angular/timer';
import { PT_BR } from '@slotted/core/i18n/pt-BR';

const NOW = Date.now();

/* The words and the digits come from the locale in force. */
@Component({
  selector: 'app-timer-locale',
  imports: [SlStack, SlTimer],
  providers: [provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } })],
  template: `
    <div slStack [gap]="2" lang="pt-BR">
      <span slTimer [deadline]="now + 252000" format="words"></span>
      <span slTimer [deadline]="now - 725000" format="words"></span>
    </div>
  `,
})
export class TimerLocale {
  protected readonly now = NOW;
}
