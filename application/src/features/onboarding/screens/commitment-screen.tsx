import { useTranslation } from "react-i18next";
import { StyleSheet, Text } from "react-native";

import { mapApiError } from "@/api/errors/classify-api-error";
import { useSignUp } from "@/features/auth/auth-mutations";
import { Card } from "@/features/onboarding/components/card";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";
import { fontSizes, fonts, lineHeights, palette } from "@/theme";

type CommitmentError = "emailAlreadyUsed" | "network" | "other";

function toCommitmentError(error: unknown): CommitmentError {
  return mapApiError<CommitmentError>(error, { network: "network", conflict: "emailAlreadyUsed" }, "other");
}

export function CommitmentScreen() {
  const { t } = useTranslation();
  const firstName = useOnboardingStore((state) => state.firstName);
  const dailyGoal = useOnboardingStore((state) => state.dailyGoal);
  const email = useOnboardingStore((state) => state.email);
  const password = useOnboardingStore((state) => state.password);
  const setPassword = useOnboardingStore((state) => state.setPassword);

  const signUp = useSignUp({ onSuccess: () => setPassword("") });
  const error = signUp.isError ? toCommitmentError(signUp.error) : null;

  if (dailyGoal === null) return null;

  const action = {
    label: t("onboarding.commitment.submit"),
    onPress: () => signUp.mutate({ email, password }),
    // Still disabled once signed up: the password is gone, and the route guard is leaving this screen.
    disabled: signUp.isPending || signUp.isSuccess,
  };

  const pledgeParams = { firstName, minutes: dailyGoal };

  return (
    <OnboardingQuestionLayout title={t("onboarding.commitment.title")} action={action}>
      <Card>
        <Text style={styles.pledge}>{t("onboarding.commitment.pledge", pledgeParams)}</Text>
      </Card>
      {error !== null ? <Text style={styles.error}>{t(`onboarding.commitment.errors.${error}`)}</Text> : null}
    </OnboardingQuestionLayout>
  );
}

const styles = StyleSheet.create({
  pledge: {
    textAlign: "center",
    fontFamily: fonts.serif,
    fontSize: fontSizes["2xl"],
    lineHeight: lineHeights["2xl"],
    color: palette.forest800,
  },
  error: {
    textAlign: "center",
    fontSize: fontSizes.sm,
    color: palette.danger300,
  },
});
