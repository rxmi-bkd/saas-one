import { useState } from "react";
import { useTranslation } from "react-i18next";

import { mapApiError } from "@/api/errors/classify-api-error";
import { Text } from "@/components/text";
import { useAuthStore } from "@/features/auth/auth-store";
import { Card } from "@/features/onboarding/components/card";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";
import { palette } from "@/theme";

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
  const signUp = useAuthStore((state) => state.signUp);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<CommitmentError | null>(null);

  if (dailyGoal === null) return null;

  async function commit() {
    setIsSubmitting(true);
    setError(null);

    try {
      await signUp(email, password);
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
        <Text variant="quote" style={{ textAlign: "center", color: palette.forest800 }}>
          {t("onboarding.commitment.pledge", pledgeParams)}
        </Text>
      </Card>
      {error !== null ? (
        <Text variant="caption" style={{ textAlign: "center", color: palette.danger300 }}>
          {t(`onboarding.commitment.errors.${error}`)}
        </Text>
      ) : null}
    </OnboardingQuestionLayout>
  );
}
