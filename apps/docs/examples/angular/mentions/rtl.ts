import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlMentions } from '@slotted/angular/mentions';
import { SlTextarea } from '@slotted/angular/textarea';

const team = [
  { id: 'user:51', label: 'Layla Haddad', description: 'Dubai branch', avatar: '' },
  { id: 'user:52', label: 'Omar Nasser', description: 'Cairo branch', avatar: '' },
  { id: 'user:53', label: 'Yara Khoury', description: 'Beirut branch', avatar: '' },
];

@Component({
  selector: 'app-mentions-rtl',
  imports: [SlField, SlFieldLabel, SlMentions, SlTextarea],
  template: `
    <div dir="rtl">
      <div slField>
        <label slFieldLabel>Branch note</label>
        <sl-mentions [defaultValue]="initial" [sources]="sources">
          <textarea slTextarea dir="auto" rows="3"></textarea>
        </sl-mentions>
      </div>
    </div>
  `,
})
export class MentionsRtl {
  protected readonly initial = '@[Omar Nasser](user:52) confirms the Cairo stock count. ';
  protected readonly sources = [{ trigger: '@', items: team }];
}
