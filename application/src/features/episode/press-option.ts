import type { Answer } from "@/features/prophet-stories/models/answer";
import type { Interaction } from "@/features/prophet-stories/models/step";

type PressedAnswer = {
  answer: Answer | null;
  /** Whether nothing is left to press: a complete answer is checked at once. */
  isComplete: boolean;
};

/** The User's answer to an Interaction once they have pressed one more of its options. */
export function pressOption(interaction: Interaction, answer: Answer | null, optionIndex: number): PressedAnswer {
  // A chronology cannot be answered yet.
  if (interaction.mechanism === "chronology") return { answer, isComplete: false };
  return { answer: optionIndex, isComplete: true };
}
