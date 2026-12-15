import { router } from "expo-router";
import { useTranslation } from "react-i18next";

import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { SummaryCard, SummaryRow } from "@/features/onboarding/components/summary-card";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";

function goToNextQuestion() {
  router.push("/commitment");
}

export function PlanReadyScreen() {
  const { t } = useTranslation();
  const firstName = useOnboardingStore((state) => state.firstName);
  const knowledgeLevel = useOnboardingStore((state) => state.knowledgeLevel);
  const dailyGoal = useOnboardingStore((state) => state.dailyGoal);
  const reminder = useOnboardingStore((state) => state.reminder);

  // Every question comes before this screen, so all the answers are there by now.
  if (firstName === null || knowledgeLevel === null || dailyGoal === null || reminder === null) return null;

  const reminderValue =
    reminder === "none" ? t("onboarding.planReady.noReminder") : t(`onboarding.reminder.options.${reminder}.time`);

  const action = {
    label: t("onboarding.continue"),
    onPress: goToNextQuestion,
  };

  return (
    <OnboardingQuestionLayout
      title={t("onboarding.planReady.title", { firstName })}
      subtitle={t("onboarding.planReady.subtitle")}
      action={action}
    >
      <SummaryCard>
        <SummaryRow
          label={t("onboarding.planReady.level")}
          value={t(`onboarding.knowledgeLevel.options.${knowledgeLevel}.name`)}
        />
        <SummaryRow
          label={t("onboarding.planReady.dailyGoal")}
          value={t("onboarding.planReady.minutes", { minutes: dailyGoal })}
        />
        <SummaryRow label={t("onboarding.planReady.reminder")} value={reminderValue} last />
      </SummaryCard>
    </OnboardingQuestionLayout>
  );
}
