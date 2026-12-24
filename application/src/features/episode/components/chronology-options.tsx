import { OptionRow } from "@/features/episode/components/option-row";
import type { AnswerResult } from "@/features/episode/episode-run";
import type { Answer } from "@/features/prophet-stories/models/answer";
import type { ChronologyInteraction } from "@/features/prophet-stories/models/step";

type ChronologyOptionsProps = {
  interaction: ChronologyInteraction;
  answer: Answer | null;
  result: AnswerResult | null;
  onOptionPress: (optionIndex: number) => void;
};

// The events of a chronology. They cannot be put in order yet, so they are only shown.
export function ChronologyOptions({ interaction, onOptionPress }: ChronologyOptionsProps) {
  return interaction.options.map((option, optionIndex) => (
    <OptionRow key={optionIndex} text={option} mark="none" disabled onPress={() => onOptionPress(optionIndex)} />
  ));
}
