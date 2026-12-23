import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

/** App Store and Google Play buttons, for a dark background. They lead nowhere until the Mobile Client is published. */
@Component({
  selector: 'app-store-buttons',
  imports: [TranslocoPipe],
  templateUrl: './store-buttons.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StoreButtons {
  protected readonly stores = ['appStore', 'googlePlay'] as const;
}
