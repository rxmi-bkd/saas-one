import type { Answer, ChronologyAnswer } from "@/features/prophet-stories/models/answer";
import type { Interaction } from "@/features/prophet-stories/models/step";

type PressedAnswer = {
  answer: Answer | null;
  /** Whether nothing is left to press: a complete answer is checked at once. */
  isComplete: boolean;
};

/** The User's answer to an Interaction once they have pressed one more of its options. */
export function pressOption(interaction: Interaction, answer: Answer | null, optionIndex: number): PressedAnswer {
  if (interaction.mechanism === "chronology") {
    const order: ChronologyAnswer = Array.isArray(answer) ? answer : [];
    if (order.includes(optionIndex)) {
      return { answer: order.filter((numberedIndex) => numberedIndex !== optionIndex), isComplete: false };
    }
    const longerOrder = [...order, optionIndex];
    return { answer: longerOrder, isComplete: longerOrder.length === interaction.options.length };
  }
  return { answer: optionIndex, isComplete: true };
}
