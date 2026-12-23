import { useTranslation } from "react-i18next";
import { Pressable } from "react-native";

import { Text } from "@/components/text";
import { ChoiceRow } from "@/features/onboarding/components/choice-row";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { ReminderIcon } from "@/features/onboarding/components/reminder-icon";
import { REMINDER_MOMENTS } from "@/features/onboarding/models/reminder";
import { goToNextStep } from "@/features/onboarding/onboarding-journey";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";
import { palette, spacing } from "@/theme";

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
      {REMINDER_MOMENTS.map((option) => {
        const icon = <ReminderIcon moment={option} />;

        return (
          <ChoiceRow
            key={option}
            label={t(`onboarding.reminder.options.${option}.name`)}
            detail={t(`onboarding.reminder.options.${option}.time`)}
            selected={reminder === option}
            onPress={() => setReminder(option)}
            icon={icon}
          />
        );
      })}

      <Pressable
        accessibilityRole="button"
        onPress={skipReminder}
        style={{ alignSelf: "center", marginTop: spacing.md }}
      >
        <Text variant="calloutSemibold" style={{ color: palette.gold300 }}>
          {t("onboarding.reminder.skip")}
        </Text>
      </Pressable>
    </OnboardingQuestionLayout>
  );
}
