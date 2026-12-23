import { useTranslation } from "react-i18next";

import { ChoiceRow } from "@/features/onboarding/components/choice-row";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { RadioGroup } from "@/features/onboarding/components/radio-group";
import { DAILY_GOALS } from "@/features/onboarding/models/daily-goal";
import { goToNextStep } from "@/features/onboarding/onboarding-journey";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";

export function DailyGoalScreen() {
  const { t } = useTranslation();
  const dailyGoal = useOnboardingStore((state) => state.dailyGoal);
  const setDailyGoal = useOnboardingStore((state) => state.setDailyGoal);

  const action = {
    label: t("onboarding.continue"),
    onPress: () => goToNextStep("dailyGoal"),
    disabled: dailyGoal === null,
  };

  return (
    <OnboardingQuestionLayout title={t("onboarding.dailyGoal.title")} action={action}>
      <RadioGroup>
        {DAILY_GOALS.map((option) => (
          <ChoiceRow
            key={option}
            role="radio"
            label={t("onboarding.dailyGoal.minutesADay", { minutes: option })}
            detail={t(`onboarding.dailyGoal.names.${option}`)}
            selected={dailyGoal === option}
            onPress={() => setDailyGoal(option)}
          />
        ))}
      </RadioGroup>
    </OnboardingQuestionLayout>
  );
}
