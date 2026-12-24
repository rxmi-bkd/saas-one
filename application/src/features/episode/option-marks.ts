import type { Answer } from "@/features/prophet-stories/models/answer";
import type { Interaction } from "@/features/prophet-stories/models/step";

import type { AnswerResult } from "./episode-run";

/** How an option shows once the answer is checked: right, wrongly picked, or neither. */
export type OptionMark = "none" | "right" | "wrong";

/** The mark of every option of an Interaction, in order. They have none until the answer is checked. */
export function getOptionMarks(
  interaction: Interaction,
  answer: Answer | null,
  result: AnswerResult | null,
): OptionMark[] {
  return interaction.options.map((_, optionIndex) => {
    // A chronology cannot be answered yet.
    if (result === null || interaction.mechanism === "chronology") return "none";
    if (optionIndex === interaction.correctOption) return "right";
    return optionIndex === answer ? "wrong" : "none";
  });
}
