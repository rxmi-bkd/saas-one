import { Component, computed, input } from '@angular/core';
import { AppLanguage } from '../../app-language';
import { ADAM } from '../../prophet-stories/prophet-story';
import { GoldButton } from '../../ui/gold-button/gold-button';
import { Ornament } from '../../ui/ornament/ornament';
import { TabBar } from '../../ui/tab-bar/tab-bar';
import { NEXT_LIFE_IN } from '../out-of-lives/out-of-lives';

type EpisodeState = 'done' | 'current' | 'locked';

/** An Episode as drawn on the path. */
interface PathEpisode {
  readonly state: EpisodeState;
  readonly title: string;
  readonly hook: string;
  /** Horizontal shift from the center of the path, in px, so the Episodes wind left and right. */
  readonly offset: number;
}

/** A Prophet Story as drawn on the path. */
interface PathProphetStory {
  readonly title: string;
  readonly episodes: readonly PathEpisode[];
}

/** An Episode with its place on the path: the height of its row and the vertical center of its button, in px. */
interface PlacedEpisode extends PathEpisode {
  /** Identifies the Episode on the screen: `<Prophet Story number>-<episode number>`, both from 1. */
  readonly id: string;
  readonly height: number;
  readonly centerY: number;
}

/** A Prophet Story laid out for drawing: its Episodes in rows, and the dotted line linking them. */
interface PlacedProphetStory {
  readonly title: string;
  readonly episodes: readonly PlacedEpisode[];
  /** Height of all the rows together, in px. */
  readonly height: number;
  /** SVG path through all the Episodes, drawn as a dotted line. */
  readonly line: string;
  /** Side of the path where the ornament goes: the one the path does not bend towards. */
  readonly ornamentSide: 'left' | 'right';
}

/** Width of the path, in px: the screen width less the 20px side padding. */
const PATH_WIDTH = 362;
/** Height of an Episode's row, in px. */
const ROW_HEIGHT = 104;

/** Gold medallion shared by reached Episodes: framed by a thin ring, lit from above, with a soft drop shadow. */
const MEDALLION =
  'text-forest-800 outline-2 outline-offset-[3px] outline-gold-200/70 active:translate-y-0.5 ' +
  'shadow-[inset_0_2px_0_rgb(255_255_255/0.55),inset_0_-3px_0_rgb(0_0_0/0.12),0_3px_0_var(--color-gold-600),0_10px_24px_rgb(0_0_0/0.35)]';

/** Classes of an Episode's button, by state. */
const EPISODE_CLASSES: Record<EpisodeState, string> = {
  done: `size-[70px] bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 ${MEDALLION}`,
  current:
    `size-20 bg-gradient-to-b from-gold-200 via-gold-300 to-gold-500 ${MEDALLION} ` +
    'drop-shadow-[0_0_18px_rgb(214_181_116/0.55)]',
  // Padlock: solid #6a776e, the color of cream-50 at 35% over forest-900, so it looks dim without being see-through
  locked:
    'size-[70px] cursor-not-allowed border border-cream-50/15 bg-forest-900 text-[#6a776e] ' +
    'shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_3px_0_rgb(0_0_0/0.25),0_8px_18px_rgb(0_0_0/0.25)]',
};

/** Where the User is in each Episode of Adam, and how far the Episode is shifted, in order. */
const ADAM_PROGRESS: readonly Pick<PathEpisode, 'state' | 'offset'>[] = [
  { state: 'done', offset: 0 },
  { state: 'current', offset: -56 },
  { state: 'locked', offset: -56 },
  { state: 'locked', offset: 0 },
];

function adamProphetStory(language: AppLanguage): PathProphetStory {
  const { storyTitle, episodes } = ADAM[language];
  const prophetStory: PathProphetStory = {
    title: storyTitle,
    episodes: ADAM_PROGRESS.map((progress, index) => {
      const { title, hook } = episodes[index];
      const episode: PathEpisode = { ...progress, title, hook };
      return episode;
    }),
  };
  return prophetStory;
}

/** Made up for the mockup, to show how one Prophet Story follows another: this one is not written yet. */
const NUH: Record<AppLanguage, PathProphetStory> = {
  en: {
    title: 'Nuh, the prophet of patience',
    episodes: [
      {
        state: 'locked',
        offset: 0,
        title: 'The call of Nuh',
        hook: 'One man alone rises to remind his people of what they have all forgotten.',
      },
      {
        state: 'locked',
        offset: 48,
        title: 'The building of the ark',
        hook: 'Amid the mockery, an immense ship takes shape.',
      },
      {
        state: 'locked',
        offset: 72,
        title: 'The flood',
        hook: 'The sky opens, the earth overflows, and the ark begins to float.',
      },
      {
        state: 'locked',
        offset: 24,
        title: 'A new beginning',
        hook: 'When the waters recede, everything has to be rebuilt.',
      },
    ],
  },
  fr: {
    title: 'Nuh, le prophète de la patience',
    episodes: [
      {
        state: 'locked',
        offset: 0,
        title: "L'appel de Nuh",
        hook: 'Un homme seul se lève pour rappeler à son peuple ce que tous ont oublié.',
      },
      {
        state: 'locked',
        offset: 48,
        title: "La construction de l'arche",
        hook: 'Sous les moqueries, un immense navire prend forme.',
      },
      {
        state: 'locked',
        offset: 72,
        title: 'Le déluge',
        hook: "Le ciel s'ouvre, la terre déborde, et l'arche commence à flotter.",
      },
      {
        state: 'locked',
        offset: 24,
        title: 'Un nouveau départ',
        hook: 'Quand les eaux se retirent, tout reste à reconstruire.',
      },
    ],
  },
};

interface HomeCopy {
  readonly close: string;
  readonly start: string;
  readonly review: string;
  readonly locked: string;
  readonly lockedExplanation: string;
  readonly outOfLives: string;
  /** Followed by the time left. */
  readonly outOfLivesExplanation: string;
}

const COPY: Record<AppLanguage, HomeCopy> = {
  en: {
    close: 'Close',
    start: 'Start',
    review: 'Review',
    locked: 'Locked',
    lockedExplanation: 'Finish the previous episodes to unlock this one.',
    outOfLives: 'Out of lives',
    outOfLivesExplanation: "You're out of lives. Next life in",
  },
  fr: {
    close: 'Fermer',
    start: 'Commencer',
    review: 'Revoir',
    locked: 'Verrouillé',
    lockedExplanation: 'Termine les épisodes précédents pour débloquer celui-ci.',
    outOfLives: 'Plus de vies',
    outOfLivesExplanation: "Tu n'as plus de vies. Prochaine vie dans",
  },
};

/** Smooth SVG path through the given points, bending halfway between each pair. */
function linePath(points: readonly (readonly [number, number])[]): string {
  if (points.length < 2) {
    return '';
  }
  const [[startX, startY], ...rest] = points;
  let path = `M${startX} ${startY}`;
  let [prevX, prevY] = points[0];
  for (const [x, y] of rest) {
    const midY = (prevY + y) / 2;
    path += ` C${prevX} ${midY} ${x} ${midY} ${x} ${y}`;
    [prevX, prevY] = [x, y];
  }
  return path;
}

/** Lays a Prophet Story's Episodes out in rows and draws the dotted line through them. */
function placeProphetStory(
  prophetStory: PathProphetStory,
  prophetStoryIndex: number,
): PlacedProphetStory {
  const episodes = prophetStory.episodes.map((episode, index) => {
    const placed: PlacedEpisode = {
      ...episode,
      id: `${prophetStoryIndex + 1}-${index + 1}`,
      height: ROW_HEIGHT,
      centerY: (index + 0.5) * ROW_HEIGHT,
    };
    return placed;
  });

  const points = episodes.map(({ offset, centerY }) => [PATH_WIDTH / 2 + offset, centerY] as const);
  const bend = episodes.reduce((sum, episode) => sum + episode.offset, 0);

  const placedProphetStory: PlacedProphetStory = {
    title: prophetStory.title,
    episodes,
    height: episodes.length * ROW_HEIGHT,
    line: linePath(points),
    ornamentSide: bend < 0 ? 'right' : 'left',
  };
  return placedProphetStory;
}

/**
 * Home screen: a stats bar with the Streak and the Lives, then a winding path of Episodes grouped by Prophet Story
 * and linked by a dotted line, over gold ornaments, with the tab bar at the bottom.
 * Can be shown with an Episode's modal open, with its title and Hook; on a locked Episode, the modal says
 * how to unlock it and has a greyed-out button. Without any Life left, the modal of a reached Episode says when
 * the next Life comes back, with a greyed-out button too.
 */
@Component({
  imports: [GoldButton, Ornament, TabBar],
  selector: 'app-home',
  host: {
    '[attr.lang]': 'language()',
    class:
      'relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-forest-600 via-forest-700 to-forest-800',
  },
  templateUrl: './home.html',
})
export class Home {
  protected readonly pathWidth = PATH_WIDTH;
  protected readonly episodeClasses = EPISODE_CLASSES;
  protected readonly nextLifeIn = NEXT_LIFE_IN;

  /** Id of the Episode whose modal is drawn open, or `null` for none. */
  readonly openEpisodeId = input<string | null>(null);

  /** Lives the User has left. */
  readonly lives = input(5);

  /** Language of the texts. */
  readonly language = input<AppLanguage>('en');

  protected readonly copy = computed(() => COPY[this.language()]);
  protected readonly prophetStories = computed(() => {
    const language = this.language();
    return [adamProphetStory(language), NUH[language]].map(placeProphetStory);
  });

  /** The Episode whose modal is drawn open, or `null` for none. */
  protected readonly openEpisode = computed(() => {
    const id = this.openEpisodeId();
    const episodes = this.prophetStories().flatMap((prophetStory) => prophetStory.episodes);
    return episodes.find((episode) => episode.id === id) ?? null;
  });
}
