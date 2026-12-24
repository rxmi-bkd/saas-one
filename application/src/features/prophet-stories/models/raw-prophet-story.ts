import type { ChoiceMechanism } from "./step";

/** The JSON format of a Prophet Story file, as produced by `prompts/narrative_architect.md`. */
export type RawProphetStory = {
  storyTitle: string;
  numberOfEpisodes: number;
  episodes: RawEpisode[];
};

/** A Prophet Story as the backend will serve it: its file, and the identifier the backend gives it. */
export type ProphetStoryResponse = RawProphetStory & {
  id: string;
};

export type RawEpisode = {
  episodeId: number;
  title: string;
  hook: string;
  steps: RawStep[];
};

export type RawNarration = {
  index: number;
  type: "narration";
  text: string;
};

export type RawChoiceInteraction = {
  index: number;
  type: "interaction";
  mechanism: ChoiceMechanism;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export type RawChronologyInteraction = {
  index: number;
  type: "interaction";
  mechanism: "chronology";
  question: string;
  options: string[];
  correctAnswer: number[];
  explanation: string;
};

export type RawLesson = {
  index: number;
  type: "lesson";
  lessonTitle: string;
  moral: string;
};

export type RawStep = RawNarration | RawChoiceInteraction | RawChronologyInteraction | RawLesson;
