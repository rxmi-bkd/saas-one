import { useTranslation } from "react-i18next";

import { ChoiceRow } from "@/features/onboarding/components/choice-row";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { TOPIC_IDS } from "@/features/onboarding/models/topic";
import { goToNextStep } from "@/features/onboarding/onboarding-journey";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";

export function InterestsScreen() {
  const { t } = useTranslation();
  const interests = useOnboardingStore((state) => state.interests);
  const toggleInterest = useOnboardingStore((state) => state.toggleInterest);

  const action = {
    label: t("onboarding.continue"),
    onPress: () => goToNextStep("interests"),
    disabled: interests.length === 0,
  };

  return (
    <OnboardingQuestionLayout title={t("onboarding.interests.title")} action={action}>
      {TOPIC_IDS.map((topicId) => (
        <ChoiceRow
          key={topicId}
          role="checkbox"
          label={t(`onboarding.interests.topics.${topicId}`)}
          selected={interests.includes(topicId)}
          onPress={() => toggleInterest(topicId)}
        />
      ))}
    </OnboardingQuestionLayout>
  );
}
