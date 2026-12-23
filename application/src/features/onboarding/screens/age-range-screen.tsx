import { useTranslation } from "react-i18next";

import { ChoiceRow } from "@/features/onboarding/components/choice-row";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { RadioGroup } from "@/features/onboarding/components/radio-group";
import { AGE_RANGES } from "@/features/onboarding/models/age-range";
import { goToNextStep } from "@/features/onboarding/onboarding-journey";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";

export function AgeRangeScreen() {
  const { t } = useTranslation();
  const ageRange = useOnboardingStore((state) => state.ageRange);
  const setAgeRange = useOnboardingStore((state) => state.setAgeRange);

  const action = {
    label: t("onboarding.continue"),
    onPress: () => goToNextStep("ageRange"),
    disabled: ageRange === null,
  };

  return (
    <OnboardingQuestionLayout title={t("onboarding.ageRange.title")} action={action}>
      <RadioGroup>
        {AGE_RANGES.map((option) => (
          <ChoiceRow
            key={option}
            role="radio"
            label={t(`onboarding.ageRange.options.${option}`)}
            selected={ageRange === option}
            onPress={() => setAgeRange(option)}
          />
        ))}
      </RadioGroup>
    </OnboardingQuestionLayout>
  );
}
