import { useTranslation } from "react-i18next";
import { AccessibilityInfo, Platform } from "react-native";

import { OptionRow } from "@/features/episode/components/option-row";
import { PlaceBadge } from "@/features/episode/components/place-badge";
import type { AnswerResult } from "@/features/episode/episode-run";
import { getEventPlaces } from "@/features/episode/event-places";
import { getOptionMarks } from "@/features/episode/option-marks";
import type { Answer } from "@/features/prophet-stories/models/answer";
import type { ChronologyInteraction } from "@/features/prophet-stories/models/step";
import { vibrateForChoice } from "@/utils/vibrate";

type ChronologyOptionsProps = {
  interaction: ChronologyInteraction;
  answer: Answer | null;
  result: AnswerResult | null;
  onOptionPress: (optionIndex: number) => void;
};

// The events of a chronology, which never move: pressing one gives it the next number or removes the one it has.
// Pressing the last one checks the answer.
export function ChronologyOptions({ interaction, answer, result, onOptionPress }: ChronologyOptionsProps) {
  const { t } = useTranslation();
  const marks = getOptionMarks(interaction, answer, result);
  const places = getEventPlaces(interaction, answer, result);
  const nextPlace = places.filter(({ place }) => place !== null).length + 1;

  // VoiceOver says by itself that the event under its focus has changed, but TalkBack does not. The last event needs
  // nothing here: the result is announced.
  function announcePress(place: number | null) {
    if (Platform.OS !== "android") return;
    if (place !== null) {
      AccessibilityInfo.announceForAccessibility(t("episode.event.removed"));
    } else if (nextPlace < places.length) {
      AccessibilityInfo.announceForAccessibility(t("episode.event.picked", { place: nextPlace }));
    }
  }

  return interaction.options.map((option, optionIndex) => {
    const mark = marks[optionIndex];
    const { place, rightPlace } = places[optionIndex];

    return (
      <OptionRow
        key={optionIndex}
        text={option}
        mark={mark}
        leading={<PlaceBadge place={place} mark={mark} />}
        trailing={rightPlace === null ? null : <PlaceBadge place={rightPlace} mark="right" />}
        spokenStatus={t(`episode.event.${mark}`, { place, rightPlace })}
        disabled={result !== null}
        onPress={() => {
          // The last event vibrates for the result instead.
          if (place !== null || nextPlace < places.length) vibrateForChoice();
          announcePress(place);
          onOptionPress(optionIndex);
        }}
      />
    );
  });
}
