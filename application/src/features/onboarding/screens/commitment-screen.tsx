import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text } from "react-native";

import { signUp } from "@/features/auth/auth-api";
import { useAuthStore } from "@/features/auth/auth-store";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";
import { type ApiErrorKind, classifyApiError } from "@/shared/api/errors/classify-api-error";
import { Card } from "@/shared/components/card";
import { fontSizes, fonts, lineHeights, palette } from "@/shared/theme";

type CommitmentError = "emailAlreadyUsed" | "network" | "other";

const COMMITMENT_ERRORS = {
  network: "network",
  unauthorized: "other",
  conflict: "emailAlreadyUsed",
  tooManyRequests: "other",
  other: "other",
} as const satisfies Record<ApiErrorKind, CommitmentError>;

function toCommitmentError(error: unknown): CommitmentError {
  return COMMITMENT_ERRORS[classifyApiError(error)];
}

export function CommitmentScreen() {
  const { t } = useTranslation();
  const firstName = useOnboardingStore((state) => state.firstName);
  const dailyGoal = useOnboardingStore((state) => state.dailyGoal);
  const email = useOnboardingStore((state) => state.email);
  const password = useOnboardingStore((state) => state.password);
  const setPassword = useOnboardingStore((state) => state.setPassword);
  const signIn = useAuthStore((state) => state.signIn);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<CommitmentError | null>(null);
  const [isSignedUp, setIsSignedUp] = useState(false);

  if (dailyGoal === null) return null;

  async function commit() {
    setIsSubmitting(true);
    setError(null);

    try {
      if (!isSignedUp) {
        await signUp(email, password);
        setIsSignedUp(true);
      }
      await signIn(email, password);
      setPassword("");
    } catch (caught) {
      setError(toCommitmentError(caught));
      setIsSubmitting(false);
    }
  }

  const action = {
    label: t("onboarding.commitment.submit"),
    onPress: () => void commit(),
    disabled: isSubmitting,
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
