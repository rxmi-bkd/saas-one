import { Component, input } from '@angular/core';
import { LandingCopy } from '../landing-copy';

/** App Store and Google Play buttons, for a dark background. They lead nowhere: the app is not published yet. */
@Component({
  selector: 'app-store-buttons',
  host: { class: 'flex flex-wrap gap-4' },
  templateUrl: './store-buttons.html',
})
export class StoreButtons {
  readonly copy = input.required<LandingCopy>();

  protected readonly buttonClasses =
    'flex h-16 min-w-48 items-center gap-3 rounded-2xl bg-cream-50 px-5 text-left text-forest-900 ' +
    'transition-colors hover:bg-gold-200 active:translate-y-0.5 ' +
    'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-gold-300';
}
