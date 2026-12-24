import { Component, input } from '@angular/core';

/** Main action of a screen or a modal: a gold gradient framed by a thick pale gold ring. */
@Component({
  selector: 'a[appGoldButton]',
  host: {
    class:
      'flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-b from-gold-300 via-gold-400 to-gold-500 py-5 text-lg font-bold outline-4 outline-gold-200/70',
    '[class.text-forest-800]': '!disabled()',
    '[class.text-ink-muted]': 'disabled()',
  },
  template: '<ng-content />',
})
export class GoldButton {
  /** Whether the text is greyed out, as before the User has made a choice. */
  readonly disabled = input(false);
}
