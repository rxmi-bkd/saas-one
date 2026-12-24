import { Component } from '@angular/core';
import { GoldButton } from '../../ui/gold-button/gold-button';
import { Ornament } from '../../ui/ornament/ornament';

/** Number of Lives a User can hold. */
const MAX_LIVES = 5;
/** Time left until the next Life comes back. */
export const NEXT_LIFE_IN = '4 h 12 min';

/**
 * Out of lives screen: shown when a wrong answer takes the User's last Life during an Episode.
 * A broken heart in a red medallion, every Life drawn empty, the time until the next one comes back,
 * and a button back to home; the Episode's progress is lost.
 */
@Component({
  imports: [GoldButton, Ornament],
  selector: 'app-out-of-lives',
  host: {
    lang: 'fr',
    class:
      'relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-forest-600 via-forest-700 to-forest-800',
  },
  templateUrl: './out-of-lives.html',
})
export class OutOfLives {
  protected readonly lives = Array.from({ length: MAX_LIVES }, (_, index) => index);
  protected readonly nextLifeIn = NEXT_LIFE_IN;
}
