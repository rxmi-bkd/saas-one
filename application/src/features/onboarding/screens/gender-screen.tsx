import { useTranslation } from "react-i18next";

import { ChoiceRow } from "@/features/onboarding/components/choice-row";
import { GenderMedallion } from "@/features/onboarding/components/gender-medallion";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { RadioGroup } from "@/features/onboarding/components/radio-group";
import { GENDERS } from "@/features/onboarding/models/gender";
import { goToNextStep } from "@/features/onboarding/onboarding-journey";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";

export function GenderScreen() {
  const { t } = useTranslation();
  const gender = useOnboardingStore((state) => state.gender);
  const setGender = useOnboardingStore((state) => state.setGender);

  const action = {
    label: t("onboarding.continue"),
    onPress: () => goToNextStep("gender"),
    disabled: gender === null,
  };

  return (
    <OnboardingQuestionLayout title={t("onboarding.gender.title")} action={action}>
      <RadioGroup>
        {GENDERS.map((option) => {
          const medallion = <GenderMedallion gender={option} />;

          return (
            <ChoiceRow
              key={option}
              role="radio"
              label={t(`onboarding.gender.options.${option}`)}
              selected={gender === option}
              onPress={() => setGender(option)}
              icon={medallion}
            />
          );
        })}
      </RadioGroup>
    </OnboardingQuestionLayout>
  );
}
