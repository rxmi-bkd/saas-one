import { router } from "expo-router";
import { useTranslation } from "react-i18next";

import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { SummaryCard, SummaryRow } from "@/features/onboarding/components/summary-card";
import { GOAL_PERIODS, type GoalTotal, getGoalTotal } from "@/features/onboarding/models/goal-total";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";

function goToNextQuestion() {
  router.push("/sign-up");
}

export function GoalMotivationScreen() {
  const { t } = useTranslation();
  const dailyGoal = useOnboardingStore((state) => state.dailyGoal);

  // The Daily Goal screen comes first, so a goal is always picked by now.
  if (dailyGoal === null) return null;

  function formatTime({ hours, minutes }: GoalTotal) {
    if (hours === 0) return t("onboarding.goalMotivation.minutes", { minutes });
    if (minutes === 0) return t("onboarding.goalMotivation.hours", { hours });
    return t("onboarding.goalMotivation.hoursAndMinutes", { hours, minutes });
  }

  const action = {
    label: t("onboarding.continue"),
    onPress: goToNextQuestion,
  };

  return (
    <OnboardingQuestionLayout
      title={t("onboarding.goalMotivation.title", { minutes: dailyGoal })}
      subtitle={t("onboarding.goalMotivation.subtitle")}
      action={action}
    >
      <SummaryCard>
        {GOAL_PERIODS.map((period, index) => {
          const total = getGoalTotal(dailyGoal, period);
          const isLast = index === GOAL_PERIODS.length - 1;

          return (
            <SummaryRow
              key={period}
              label={t(`onboarding.goalMotivation.periods.${period}`)}
              value={formatTime(total)}
              detail={t("onboarding.goalMotivation.steps", { count: total.steps })}
              emphasis="display"
              last={isLast}
            />
          );
        })}
      </SummaryCard>
    </OnboardingQuestionLayout>
  );
}
