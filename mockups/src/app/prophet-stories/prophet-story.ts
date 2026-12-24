import { AppLanguage } from '../app-language';
import adamEn from './adam.en.json';
import adamFr from './adam.fr.json';

/** A Step that tells a short passage of the Prophet Story. */
export interface Narration {
  readonly type: 'narration';
  readonly text: string;
}

/** An Interaction answered by picking one option. */
export interface ChoiceInteraction {
  readonly type: 'interaction';
  readonly mechanism: 'anticipation' | 'motivation' | 'contrast';
  readonly question: string;
  readonly options: readonly string[];
  /** Index of the right option. */
  readonly correctAnswer: number;
  readonly explanation: string;
}

/** An Interaction answered by putting every option in order. */
export interface ChronologyInteraction {
  readonly type: 'interaction';
  readonly mechanism: 'chronology';
  readonly question: string;
  /** The events, shuffled. */
  readonly options: readonly string[];
  /** Indexes into `options`, in the right order. */
  readonly correctAnswer: readonly number[];
  readonly explanation: string;
}

export type Interaction = ChoiceInteraction | ChronologyInteraction;

/** The Step that ends every Episode with its moral. */
export interface Lesson {
  readonly type: 'lesson';
  readonly lessonTitle: string;
  readonly moral: string;
}

export type Step = Narration | Interaction | Lesson;

export interface Episode {
  readonly title: string;
  /** The single sentence that sets the scene before the Episode begins. */
  readonly hook: string;
  readonly steps: readonly Step[];
}

export interface ProphetStory {
  readonly storyTitle: string;
  readonly episodes: readonly Episode[];
}

/** The Prophet Story of Adam in each language. The files are copies of the ones in `application/assets/prophet-stories`. */
export const ADAM = { en: adamEn, fr: adamFr } as Record<AppLanguage, ProphetStory>;
