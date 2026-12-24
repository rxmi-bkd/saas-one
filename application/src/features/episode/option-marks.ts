import type { Answer } from "@/features/prophet-stories/models/answer";
import type { ChronologyInteraction, Interaction } from "@/features/prophet-stories/models/step";

import type { AnswerResult } from "./episode-run";
import { getEventPlaces } from "./event-places";

/** How an option shows: numbered in a chronology not checked yet, right or wrong once it is checked, or none of these. */
export type OptionMark = "none" | "picked" | "right" | "wrong";

/** The mark of every option of an Interaction, in the order shown. */
export function getOptionMarks(
  interaction: Interaction,
  answer: Answer | null,
  result: AnswerResult | null,
): OptionMark[] {
  if (interaction.mechanism === "chronology") return getEventMarks(interaction, answer, result);

  return interaction.options.map((_, optionIndex) => {
    if (result === null) return "none";
    if (optionIndex === interaction.correctOption) return "right";
    return optionIndex === answer ? "wrong" : "none";
  });
}

function getEventMarks(
  interaction: ChronologyInteraction,
  answer: Answer | null,
  result: AnswerResult | null,
): OptionMark[] {
  return getEventPlaces(interaction, answer, result).map(({ place, rightPlace }) => {
    if (place === null) return "none";
    if (result === null) return "picked";
    // A right answer gives no right places: every event is in its own.
    return result === "right" || place === rightPlace ? "right" : "wrong";
  });
}
