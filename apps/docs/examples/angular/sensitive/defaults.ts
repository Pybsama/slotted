import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { provideSensitiveDefaults, SlSensitive } from '@slotted/angular/sensitive';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/* The vault hides every secret after ten seconds; the recovery code is shown only while held. */
@Component({
  selector: 'app-sensitive-defaults',
  imports: [SlInline, SlSensitive, SlStack, SlText],
  providers: [provideSensitiveDefaults({ hideAfter: 10_000 })],
  template: `
    <div slStack [gap]="2">
      <div slInline justify="between" align="baseline" [gap]="4">
        <p slText>SFTP password</p>
        <span slSensitive label="SFTP password">Kx7!pq2Lw</span>
      </div>
      <div slInline justify="between" align="baseline" [gap]="4">
        <p slText>Recovery code</p>
        <span slSensitive label="recovery code" reveal="hold">8F2K-QM4T-77ZD</span>
      </div>
    </div>
  `,
})
export class SensitiveDefaults {}
