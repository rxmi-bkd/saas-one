import { ChangeDetectionStrategy, Component } from '@angular/core';

import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-password-updated',
  imports: [TranslocoPipe],
  templateUrl: './password-updated.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PasswordUpdated {}
