import type { Answer, ChronologyAnswer } from "@/features/prophet-stories/models/answer";
import type { ChronologyInteraction } from "@/features/prophet-stories/models/step";

import type { AnswerResult } from "./episode-run";

/** The places of an event, from 1. */
export type EventPlaces = {
  /** The place the User gave it, null until they press it. */
  place: number | null;
  /** Its right place, null unless the answer turned out wrong. */
  rightPlace: number | null;
};

/** The places of every event of a chronology, in the order shown. */
export function getEventPlaces(
  interaction: ChronologyInteraction,
  answer: Answer | null,
  result: AnswerResult | null,
): EventPlaces[] {
  const givenOrder: ChronologyAnswer = Array.isArray(answer) ? answer : [];
  return interaction.options.map((_, optionIndex) => ({
    place: placeIn(givenOrder, optionIndex),
    rightPlace: result === "wrong" ? placeIn(interaction.correctOrder, optionIndex) : null,
  }));
}

function placeIn(order: ChronologyAnswer, optionIndex: number): number | null {
  const position = order.indexOf(optionIndex);
  return position === -1 ? null : position + 1;
}
