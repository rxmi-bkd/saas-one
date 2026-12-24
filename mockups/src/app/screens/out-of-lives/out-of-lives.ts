import { Component, computed, input } from '@angular/core';
import { AppLanguage } from '../../app-language';
import { GoldButton } from '../../ui/gold-button/gold-button';
import { Ornament } from '../../ui/ornament/ornament';

/** Number of Lives a User can hold. */
const MAX_LIVES = 5;
/** Time left until the next Life comes back. */
export const NEXT_LIFE_IN = '4 h 12 min';

interface OutOfLivesCopy {
  readonly title: string;
  readonly explanation: string;
  readonly nextLife: string;
  readonly backToHome: string;
}

const COPY: Record<AppLanguage, OutOfLivesCopy> = {
  en: {
    title: 'Out of lives',
    explanation: 'That was your last life. Your progress in this episode is lost.',
    nextLife: 'Next life in',
    backToHome: 'Back to home',
  },
  fr: {
    title: 'Plus de vies',
    explanation: "C'était ta dernière vie. Ta progression dans cet épisode est perdue.",
    nextLife: 'Prochaine vie dans',
    backToHome: "Retour à l'accueil",
  },
};

/**
 * Out of lives screen: shown when a wrong answer takes the User's last Life during an Episode.
 * A broken heart in a red medallion, every Life drawn empty, the time until the next one comes back,
 * and a button back to home; the Episode's progress is lost.
 */
@Component({
  imports: [GoldButton, Ornament],
  selector: 'app-out-of-lives',
  host: {
    '[attr.lang]': 'language()',
    class:
      'relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-forest-600 via-forest-700 to-forest-800',
  },
  templateUrl: './out-of-lives.html',
})
export class OutOfLives {
  /** Language of the texts. */
  readonly language = input<AppLanguage>('en');

  protected readonly copy = computed(() => COPY[this.language()]);
  protected readonly lives = Array.from({ length: MAX_LIVES }, (_, index) => index);
  protected readonly nextLifeIn = NEXT_LIFE_IN;
}
