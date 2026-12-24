import { Component, computed, input } from '@angular/core';
import { AppLanguage } from '../../app-language';
import {
  ADAM,
  ChoiceInteraction,
  ChronologyInteraction,
  Interaction,
} from '../../prophet-stories/prophet-story';
import { GoldButton } from '../../ui/gold-button/gold-button';

/** Lives the User has before answering. */
const LIVES = 5;

/**
 * Where the User is with an Interaction: no answer yet, a chronology with only its first event tapped,
 * or a complete answer, which is checked straight away.
 */
type AnswerState = 'none' | 'started' | 'right' | 'wrong';

/** How a row is drawn: plain, tapped in a chronology not complete yet, right (green) or wrong (red). */
type Mark = 'none' | 'picked' | 'right' | 'wrong';

/** A row of the Interaction card: one option, the badge before an event, and how it is marked. */
interface Row {
  readonly text: string;
  /** Place the User gave an event, empty until they tap it; `null` for a choice, which has no badge. */
  readonly badge: string | null;
  readonly mark: Mark;
  /** Right place of an event, shown on every row of a wrong answer; `null` otherwise. */
  readonly rightPlace: number | null;
}

/** Rows of a choice: once checked, the right option is green; a wrong answer picks the first wrong one. */
function choiceRows(interaction: ChoiceInteraction, answer: AnswerState): Row[] {
  const right = interaction.correctAnswer;
  const wrongPick = right === 0 ? 1 : 0;
  return interaction.options.map((text, index) => {
    let mark: Mark = 'none';
    if (index === right && (answer === 'right' || answer === 'wrong')) {
      mark = 'right';
    } else if (index === wrongPick && answer === 'wrong') {
      mark = 'wrong';
    }
    const row: Row = { text, badge: null, mark, rightPlace: null };
    return row;
  });
}

/**
 * Rows of a chronology, always in the order first shown: the User taps the events in order, and each gets
 * its place as a badge. Until the last one, tapping a numbered event again removes its number and shifts the
 * later ones down. A wrong answer swaps the first two events.
 */
function chronologyRows(interaction: ChronologyInteraction, answer: AnswerState): Row[] {
  const rightOrder = interaction.correctAnswer;
  const [first, second, ...rest] = rightOrder;
  const givenOrder = answer === 'wrong' ? [second, first, ...rest] : rightOrder;
  return interaction.options.map((text, index) => {
    const givenPlace = givenOrder.indexOf(index) + 1;
    const isTapped = answer !== 'none' && (answer !== 'started' || givenPlace === 1);
    if (!isTapped) {
      const untapped: Row = { text, badge: '', mark: 'none', rightPlace: null };
      return untapped;
    }
    const badge = String(givenPlace);
    if (answer === 'started') {
      const tapped: Row = { text, badge, mark: 'picked', rightPlace: null };
      return tapped;
    }
    const rightPlace = rightOrder.indexOf(index) + 1;
    const isRight = givenPlace === rightPlace;
    const checked: Row = {
      text,
      badge,
      mark: isRight ? 'right' : 'wrong',
      rightPlace: answer === 'wrong' ? rightPlace : null,
    };
    return checked;
  });
}

function interactionRows(interaction: Interaction, answer: AnswerState): Row[] {
  return interaction.mechanism === 'chronology'
    ? chronologyRows(interaction, answer)
    : choiceRows(interaction, answer);
}

/** Classes of a row's button, by mark. */
const ROW_CLASSES: Record<Mark, string> = {
  none: 'border-cream-300 bg-white text-ink shadow-[0_2px_0_var(--color-cream-300)]',
  picked: 'border-gold-500 bg-gold-200/40 text-ink shadow-[0_2px_0_var(--color-gold-500)]',
  right:
    'border-forest-500 bg-forest-500/10 text-forest-800 shadow-[0_2px_0_var(--color-forest-500)]',
  wrong: 'border-red-400 bg-red-50 text-red-800 shadow-[0_2px_0_var(--color-red-400)]',
};

/** Classes of a row's badge, by mark. */
const BADGE_CLASSES: Record<Mark, string> = {
  none: 'bg-gold-200 text-forest-800',
  picked: 'bg-gold-500 text-white',
  right: 'bg-forest-500 text-cream-50',
  wrong: 'bg-red-400 text-white',
};

interface StepCopy {
  readonly quit: string;
  readonly progress: string;
  readonly lesson: string;
  readonly rightPlace: string;
  readonly right: string;
  readonly wrong: string;
  readonly continue: string;
  readonly finish: string;
  readonly quitCard: {
    readonly title: string;
    readonly explanation: string;
    readonly continue: string;
    readonly quit: string;
  };
}

const COPY: Record<AppLanguage, StepCopy> = {
  en: {
    quit: 'Quit the episode',
    progress: 'Progress',
    lesson: 'Lesson',
    rightPlace: 'Right place: ',
    right: 'Well done!',
    wrong: 'Not quite',
    continue: 'Continue',
    finish: 'Finish',
    quitCard: {
      title: 'Quit this episode?',
      explanation:
        'Your progress in this episode will be lost, and you will have to start it again from the beginning.',
      continue: 'Continue the episode',
      quit: 'Quit',
    },
  },
  fr: {
    quit: "Quitter l'épisode",
    progress: 'Progression',
    lesson: 'Leçon',
    rightPlace: 'Bonne place : ',
    right: 'Bien joué !',
    wrong: 'Pas tout à fait',
    continue: 'Continuer',
    finish: 'Terminer',
    quitCard: {
      title: 'Quitter cet épisode ?',
      explanation:
        'Ta progression dans cet épisode sera perdue, et tu devras le recommencer depuis le début.',
      continue: "Continuer l'épisode",
      quit: 'Quitter',
    },
  },
};

/**
 * Step screen: one Step of an Episode of the Prophet Story of Adam, opened from the Episode's modal on `home`.
 * A card at the top holds a cross to quit, the Episode's title, the progress through its Steps and the Lives left.
 * A second card holds the Step: a Narration, an Interaction or the Lesson. It scrolls when too tall.
 * A button at the bottom goes on (Narration) or finishes the Episode (Lesson). An Interaction has none:
 * tapping an option, or the last event of a chronology, checks the answer straight away.
 * Its rows then turn green or red and a sheet at the bottom gives the explanation, with a button to go on.
 * A wrong answer takes a Life.
 * It can be drawn with the cross pressed: a modal warns that the Episode's progress will be lost.
 */
@Component({
  imports: [GoldButton],
  selector: 'app-step',
  host: {
    '[attr.lang]': 'language()',
    class:
      'relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-forest-600 via-forest-700 to-forest-800',
  },
  templateUrl: './step.html',
})
export class Step {
  /** Number of the Episode, from 1. */
  readonly episodeNumber = input.required<number>();
  /** Number of the Step in its Episode, from 1. */
  readonly stepNumber = input.required<number>();
  /** Where the User is with their answer, for an Interaction. */
  readonly answer = input<AnswerState>('none');
  /** Whether the quit modal is drawn open, as after pressing the cross. */
  readonly quitting = input(false);
  /** Language of the texts. */
  readonly language = input<AppLanguage>('en');

  protected readonly rowClasses = ROW_CLASSES;
  protected readonly badgeClasses = BADGE_CLASSES;

  protected readonly copy = computed(() => COPY[this.language()]);
  protected readonly episode = computed(
    () => ADAM[this.language()].episodes[this.episodeNumber() - 1],
  );
  protected readonly step = computed(() => this.episode().steps[this.stepNumber() - 1]);
  protected readonly total = computed(() => this.episode().steps.length);
  protected readonly percent = computed(() => (this.stepNumber() / this.total()) * 100);
  protected readonly lives = computed(() => (this.answer() === 'wrong' ? LIVES - 1 : LIVES));
  protected readonly checked = computed(
    () => this.answer() === 'right' || this.answer() === 'wrong',
  );

  /** The options of the Interaction, or none for a Narration or a Lesson. */
  protected readonly rows = computed(() => {
    const step = this.step();
    return step.type === 'interaction' ? interactionRows(step, this.answer()) : [];
  });
}
