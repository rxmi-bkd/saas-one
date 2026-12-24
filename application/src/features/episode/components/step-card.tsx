import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { Text } from "@/components/text";
import { ChoiceOptions } from "@/features/episode/components/choice-options";
import { ChronologyOptions } from "@/features/episode/components/chronology-options";
import { FirstRead } from "@/features/episode/components/first-read";
import { FramedCard } from "@/features/episode/components/framed-card";
import type { AnswerResult } from "@/features/episode/episode-run";
import type { Answer } from "@/features/prophet-stories/models/answer";
import type { Interaction, Lesson, Narration, Step } from "@/features/prophet-stories/models/step";
import { palette, radii, spacing } from "@/theme";

type AnswerProps = {
  answer: Answer | null;
  result: AnswerResult | null;
  onOptionPress: (optionIndex: number) => void;
};

function NarrationCard({ narration }: { narration: Narration }) {
  return (
    <FramedCard>
      <FirstRead>
        <Text variant="passage" style={{ color: palette.ink }}>
          {narration.text}
        </Text>
      </FirstRead>
    </FramedCard>
  );
}

function InteractionCard({ interaction, ...answerProps }: AnswerProps & { interaction: Interaction }) {
  return (
    <FramedCard style={{ gap: spacing.md }}>
      <FirstRead isHeader>
        <Text variant="question" style={{ color: palette.forest700 }}>
          {interaction.question}
        </Text>
      </FirstRead>
      <View style={{ gap: spacing.sm }}>
        {interaction.mechanism === "chronology" ? (
          <ChronologyOptions interaction={interaction} {...answerProps} />
        ) : (
          <ChoiceOptions interaction={interaction} {...answerProps} />
        )}
      </View>
    </FramedCard>
  );
}

// A short gold line with a dot in the middle.
function Divider() {
  const line = <View style={{ flex: 1, height: 1, backgroundColor: palette.gold300 }} />;

  return (
    <View style={{ width: 96, flexDirection: "row", alignItems: "center", gap: spacing.xs }}>
      {line}
      <View style={{ width: 6, height: 6, borderRadius: radii.full, backgroundColor: palette.gold400 }} />
      {line}
    </View>
  );
}

function LessonCard({ lesson }: { lesson: Lesson }) {
  const { t } = useTranslation();

  return (
    <FramedCard style={{ alignItems: "center", gap: spacing.md, paddingVertical: spacing.xl }}>
      <FirstRead isHeader>
        <Text variant="overline" style={{ textAlign: "center", color: palette.gold600 }}>
          {t("episode.lesson")}
        </Text>
        <Text variant="quote" style={{ textAlign: "center", color: palette.forest700 }}>
          {lesson.title}
        </Text>
      </FirstRead>
      <Divider />
      <Text variant="cardBody" style={{ textAlign: "center", color: palette.ink }}>
        {lesson.moral}
      </Text>
    </FramedCard>
  );
}

// The card of the current Step. The answer only matters to an Interaction.
export function StepCard({ step, ...answerProps }: AnswerProps & { step: Step }) {
  switch (step.kind) {
    case "narration":
      return <NarrationCard narration={step} />;
    case "interaction":
      return <InteractionCard interaction={step} {...answerProps} />;
    case "lesson":
      return <LessonCard lesson={step} />;
  }
}
