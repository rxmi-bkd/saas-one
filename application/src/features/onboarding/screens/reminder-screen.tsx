import { useTranslation } from "react-i18next";

import { TextButton } from "@/components/text-button";
import { ChoiceRow } from "@/features/onboarding/components/choice-row";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { RadioGroup } from "@/features/onboarding/components/radio-group";
import { ReminderIcon } from "@/features/onboarding/components/reminder-icon";
import { REMINDER_MOMENTS } from "@/features/onboarding/models/reminder";
import { goToNextStep } from "@/features/onboarding/onboarding-journey";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";

export function ReminderScreen() {
  const { t } = useTranslation();
  const reminder = useOnboardingStore((state) => state.reminder);
  const setReminder = useOnboardingStore((state) => state.setReminder);

  function skipReminder() {
    setReminder("none");
    goToNextStep("reminder");
  }

  const action = {
    label: t("onboarding.continue"),
    onPress: () => goToNextStep("reminder"),
    disabled: reminder === null,
  };

  return (
    <OnboardingQuestionLayout title={t("onboarding.reminder.title")} action={action}>
      <RadioGroup>
        {REMINDER_MOMENTS.map((option) => {
          const icon = <ReminderIcon moment={option} />;

          return (
            <ChoiceRow
              key={option}
              role="radio"
              label={t(`onboarding.reminder.options.${option}.name`)}
              detail={t(`onboarding.reminder.options.${option}.time`)}
              selected={reminder === option}
              onPress={() => setReminder(option)}
              icon={icon}
            />
          );
        })}
      </RadioGroup>

      <TextButton variant="gold" label={t("onboarding.reminder.skip")} onPress={skipReminder} />
    </OnboardingQuestionLayout>
  );
}
