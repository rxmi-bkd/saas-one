import { type StoreApi, createStore } from "zustand";

import { getHeldLives } from "@/features/progress/lives";
import type { Progress } from "@/features/progress/models/progress";
import { finishEpisode, loseLife } from "@/features/progress/progress-actions";
import { getEpisodeStates } from "@/features/prophet-stories/episode-states";
import { isCorrectAnswer } from "@/features/prophet-stories/is-correct-answer";
import type { Answer } from "@/features/prophet-stories/models/answer";
import type { Episode } from "@/features/prophet-stories/models/episode";
import type { ProphetStory } from "@/features/prophet-stories/models/prophet-story";

import { pressOption } from "./press-option";

export type AnswerResult = "right" | "wrong";

/** Where the User is in an Episode, from its first Step to its end, and what they can do there. In memory only. */
export type EpisodeRun = {
  episode: Episode;
  interactionCount: number;
  status: "ongoing" | "complete" | "outOfLives";
  stepIndex: number;
  /** The answer to the current Interaction, null until an option is pressed. */
  answer: Answer | null;
  /** How the answer turned out, null until it is checked. */
  result: AnswerResult | null;
  rightAnswerCount: number;
  /** Whether a wrong answer took the last Life here. Decided when the answer is checked, even if a Life comes back since. */
  hasLostLastLife: boolean;
  /** Presses an option of the current Interaction. A complete answer is checked at once, and cannot change any more. */
  pressOption: (optionIndex: number) => void;
  /**
   * Goes on to the next Step, or ends the Episode: complete after the last Step, whatever Lives are left, or out of
   * Lives once a wrong answer took the last one. An Interaction must be answered first.
   * It takes the Step the User sees, so that a second press before the next one shows does not skip it.
   */
  continueFrom: (stepIndex: number) => void;
};

export type EpisodeRunStore = StoreApi<EpisodeRun>;

export type EpisodeToStart = {
  prophetStories: readonly ProphetStory[];
  progress: Progress;
  prophetStoryId: string;
  episodeIndex: number;
};

/**
 * Starts an Episode from its first Step. Returns null when it cannot start: it is locked, does not exist, or the User
 * holds no Life now.
 */
export function startEpisode({
  prophetStories,
  progress,
  prophetStoryId,
  episodeIndex,
}: EpisodeToStart): EpisodeRunStore | null {
  const episode = prophetStories.find(({ id }) => id === prophetStoryId)?.episodes[episodeIndex];
  if (episode === undefined) return null;

  const state = getEpisodeStates(prophetStories, progress.finishedEpisodes)[prophetStoryId][episodeIndex];
  if (state === "locked" || getHeldLives(progress.lives, Date.now()).count === 0) return null;

  return createStore<EpisodeRun>()((set, get) => ({
    episode,
    interactionCount: episode.steps.filter(({ kind }) => kind === "interaction").length,
    status: "ongoing",
    stepIndex: 0,
    answer: null,
    result: null,
    rightAnswerCount: 0,
    hasLostLastLife: false,

    pressOption: (optionIndex) => {
      const { stepIndex, result, rightAnswerCount } = get();
      const step = episode.steps[stepIndex];
      if (step.kind !== "interaction" || result !== null) return;

      const { answer, isComplete } = pressOption(step, get().answer, optionIndex);
      if (!isComplete || answer === null) {
        set({ answer });
      } else if (isCorrectAnswer(step, answer)) {
        set({ answer, result: "right", rightAnswerCount: rightAnswerCount + 1 });
      } else {
        set({ answer, result: "wrong", hasLostLastLife: loseLife() });
      }
    },

    continueFrom: (seenStepIndex) => {
      const { status, stepIndex, result, hasLostLastLife } = get();
      if (status !== "ongoing" || stepIndex !== seenStepIndex) return;
      if (episode.steps[stepIndex].kind === "interaction" && result === null) return;

      if (hasLostLastLife) {
        set({ status: "outOfLives" });
      } else if (stepIndex < episode.steps.length - 1) {
        set({ stepIndex: stepIndex + 1, answer: null, result: null });
      } else {
        finishEpisode(prophetStoryId, episodeIndex);
        set({ status: "complete" });
      }
    },
  }));
}
