import type { Answer, ChoiceAnswer, ChronologyAnswer } from "./models/answer";
import type { ChoiceInteraction, ChronologyInteraction, Interaction } from "./models/step";

export function isCorrectAnswer(interaction: Interaction, answer: Answer): boolean {
  if (interaction.mechanism === "chronology") {
    return isChronologyAnswer(answer) && isCorrectOrder(interaction, answer);
  }
  return isChoiceAnswer(answer) && isCorrectOption(interaction, answer);
}

function isChoiceAnswer(answer: Answer): answer is ChoiceAnswer {
  return typeof answer === "number";
}

function isChronologyAnswer(answer: Answer): answer is ChronologyAnswer {
  return Array.isArray(answer);
}

function isCorrectOption(interaction: ChoiceInteraction, answer: ChoiceAnswer): boolean {
  return answer === interaction.correctOption;
}

function isCorrectOrder(interaction: ChronologyInteraction, answer: ChronologyAnswer): boolean {
  const expected = interaction.correctOrder;
  const hasSameLength = answer.length === expected.length;
  return hasSameLength && answer.every((optionIndex, position) => optionIndex === expected[position]);
}
