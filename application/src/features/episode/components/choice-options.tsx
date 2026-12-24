import { OptionRow } from "@/features/episode/components/option-row";
import type { AnswerResult } from "@/features/episode/episode-run";
import { getOptionMarks } from "@/features/episode/option-marks";
import type { Answer } from "@/features/prophet-stories/models/answer";
import type { ChoiceInteraction } from "@/features/prophet-stories/models/step";

type ChoiceOptionsProps = {
  interaction: ChoiceInteraction;
  answer: Answer | null;
  result: AnswerResult | null;
  onOptionPress: (optionIndex: number) => void;
};

// The options of a choice: pressing one checks the answer.
export function ChoiceOptions({ interaction, answer, result, onOptionPress }: ChoiceOptionsProps) {
  const marks = getOptionMarks(interaction, answer, result);

  return interaction.options.map((option, optionIndex) => (
    <OptionRow
      key={optionIndex}
      text={option}
      mark={marks[optionIndex]}
      disabled={result !== null}
      onPress={() => onOptionPress(optionIndex)}
    />
  ));
}
