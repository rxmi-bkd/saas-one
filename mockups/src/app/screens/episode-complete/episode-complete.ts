import { Component } from '@angular/core';
import { ADAM } from '../../prophet-stories/prophet-story';
import { GoldButton } from '../../ui/gold-button/gold-button';
import { Ornament } from '../../ui/ornament/ornament';

/** The Episode just finished: the current one on `home`. */
const EPISODE = ADAM.episodes[1];
const INTERACTION_COUNT = EPISODE.steps.filter((step) => step.type === 'interaction').length;

/** One result of the Episode, shown as a tile: its label, value and the icon it is drawn with. */
interface Stat {
  readonly label: string;
  readonly value: string;
  readonly icon: 'correct' | 'streak';
}

const STATS: readonly Stat[] = [
  {
    label: 'Bonnes réponses',
    value: `${INTERACTION_COUNT} / ${INTERACTION_COUNT}`,
    icon: 'correct',
  },
  { label: 'Série', value: '13 jours', icon: 'streak' },
];

/**
 * Episode complete screen: shown once the button on the Episode's Lesson is pressed.
 * A gold medallion with a trophy, the Episode's title, two tiles (right answers and Streak)
 * and a button back to home.
 */
@Component({
  imports: [GoldButton, Ornament],
  selector: 'app-episode-complete',
  host: {
    lang: 'fr',
    class:
      'relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-forest-600 via-forest-700 to-forest-800',
  },
  templateUrl: './episode-complete.html',
})
export class EpisodeComplete {
  protected readonly title = EPISODE.title;
  protected readonly stats = STATS;
}
