import { Component, computed, input } from '@angular/core';
import { AppLanguage } from '../../app-language';
import { ADAM } from '../../prophet-stories/prophet-story';
import { GoldButton } from '../../ui/gold-button/gold-button';
import { Ornament } from '../../ui/ornament/ornament';

/** Place in Adam of the Episode just finished, from 0: the current one on `home`. */
const EPISODE_INDEX = 1;

/** One result of the Episode, shown as a tile: its label, value and the icon it is drawn with. */
interface Stat {
  readonly label: string;
  readonly value: string;
  readonly icon: 'correct' | 'streak';
}

interface EpisodeCompleteCopy {
  readonly title: string;
  readonly rightAnswers: string;
  readonly streak: string;
  readonly streakDays: string;
  readonly continue: string;
}

const COPY: Record<AppLanguage, EpisodeCompleteCopy> = {
  en: {
    title: 'Episode complete!',
    rightAnswers: 'Right answers',
    streak: 'Streak',
    streakDays: '13 days',
    continue: 'Continue',
  },
  fr: {
    title: 'Épisode terminé !',
    rightAnswers: 'Bonnes réponses',
    streak: 'Série',
    streakDays: '13 jours',
    continue: 'Continuer',
  },
};

/**
 * Episode complete screen: shown once the button on the Episode's Lesson is pressed.
 * A gold medallion with a trophy, the Episode's title, two tiles (right answers and Streak)
 * and a button back to home.
 */
@Component({
  imports: [GoldButton, Ornament],
  selector: 'app-episode-complete',
  host: {
    '[attr.lang]': 'language()',
    class:
      'relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-forest-600 via-forest-700 to-forest-800',
  },
  templateUrl: './episode-complete.html',
})
export class EpisodeComplete {
  /** Language of the texts. */
  readonly language = input<AppLanguage>('en');

  protected readonly copy = computed(() => COPY[this.language()]);
  protected readonly episode = computed(() => ADAM[this.language()].episodes[EPISODE_INDEX]);
  protected readonly stats = computed<readonly Stat[]>(() => {
    const { rightAnswers, streak, streakDays } = this.copy();
    const count = this.episode().steps.filter((step) => step.type === 'interaction').length;
    return [
      { label: rightAnswers, value: `${count} / ${count}`, icon: 'correct' },
      { label: streak, value: streakDays, icon: 'streak' },
    ];
  });
}
