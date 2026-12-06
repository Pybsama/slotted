import { Directive } from '@angular/core';

import { SlField } from '@slotted/angular/field';

/**
 * Takes the country picker out of the field's wiring: the field's label names
 * the number, and the button names itself by the country it holds.
 */
@Directive({
  selector: 'sl-select[slPhoneFieldCountry]',
  standalone: true,
  providers: [{ provide: SlField, useValue: null }],
})
export class SlPhoneFieldCountry {}
