import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View } from "react-native";

import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { SummaryCard } from "@/features/onboarding/components/summary-card";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";
import { fontSizes, fonts, palette, spacing } from "@/shared/theme";

export function CommitmentScreen() {
  const { t } = useTranslation();
  const firstName = useOnboardingStore((state) => state.firstName);
  const dailyGoal = useOnboardingStore((state) => state.dailyGoal);
  const commit = useOnboardingStore((state) => state.commit);

  // Every question comes before this screen, so the answers are there by now.
  if (firstName === null || dailyGoal === null) return null;

  const action = {
    label: t("onboarding.commitment.submit"),
    onPress: commit,
  };

  return (
    <OnboardingQuestionLayout
      title={t("onboarding.commitment.title")}
      subtitle={t("onboarding.commitment.subtitle")}
      action={action}
    >
      <SummaryCard>
        <View style={styles.pledge}>
          <Text style={styles.pledgeText}>
            {t("onboarding.commitment.pledge", { firstName, minutes: dailyGoal, days: 7 })}
          </Text>
        </View>
      </SummaryCard>
    </OnboardingQuestionLayout>
  );
}

const styles = StyleSheet.create({
  pledge: {
    paddingVertical: spacing.xl,
  },
  pledgeText: {
    textAlign: "center",
    fontFamily: fonts.serif,
    fontSize: fontSizes["2xl"],
    color: palette.forest800,
  },
});
