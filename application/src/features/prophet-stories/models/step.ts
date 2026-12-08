export type ChoiceMechanism = "anticipation" | "motivation" | "contrast";

export type Mechanism = ChoiceMechanism | "chronology";

export type Narration = {
  kind: "narration";
  text: string;
};

export type ChoiceInteraction = {
  kind: "interaction";
  mechanism: ChoiceMechanism;
  question: string;
  options: string[];
  correctOption: number;
  explanation: string;
};

export type ChronologyInteraction = {
  kind: "interaction";
  mechanism: "chronology";
  question: string;
  options: string[];
  correctOrder: number[];
  explanation: string;
};

export type Interaction = ChoiceInteraction | ChronologyInteraction;

export type Lesson = {
  kind: "lesson";
  title: string;
  moral: string;
};

export type Step = Narration | Interaction | Lesson;
