import { useTranslation } from "react-i18next";

import { Bars } from "@/features/onboarding/components/bars";
import { ChoiceRow } from "@/features/onboarding/components/choice-row";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { RadioGroup } from "@/features/onboarding/components/radio-group";
import { KNOWLEDGE_LEVELS, type KnowledgeLevel } from "@/features/onboarding/models/knowledge-level";
import { goToNextStep } from "@/features/onboarding/onboarding-journey";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";

const BARS: Record<KnowledgeLevel, 1 | 2 | 3> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
};

export function KnowledgeLevelScreen() {
  const { t } = useTranslation();
  const knowledgeLevel = useOnboardingStore((state) => state.knowledgeLevel);
  const setKnowledgeLevel = useOnboardingStore((state) => state.setKnowledgeLevel);

  const action = {
    label: t("onboarding.continue"),
    onPress: () => goToNextStep("knowledgeLevel"),
    disabled: knowledgeLevel === null,
  };

  return (
    <OnboardingQuestionLayout title={t("onboarding.knowledgeLevel.title")} action={action}>
      <RadioGroup>
        {KNOWLEDGE_LEVELS.map((option) => {
          const bars = <Bars filled={BARS[option]} />;

          return (
            <ChoiceRow
              key={option}
              role="radio"
              label={t(`onboarding.knowledgeLevel.options.${option}.name`)}
              detail={t(`onboarding.knowledgeLevel.options.${option}.description`)}
              selected={knowledgeLevel === option}
              onPress={() => setKnowledgeLevel(option)}
              icon={bars}
            />
          );
        })}
      </RadioGroup>
    </OnboardingQuestionLayout>
  );
}
