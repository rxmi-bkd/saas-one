import { useTranslation } from "react-i18next";

import { mapApiError } from "@/api/errors/classify-api-error";
import { Text } from "@/components/text";
import { useSignUp } from "@/features/auth/auth-mutations";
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

  const signUp = useSignUp({ onSuccess: () => setPassword("") });
  const error = signUp.isError ? toCommitmentError(signUp.error) : null;

  if (dailyGoal === null) return null;

  const action = {
    label: t("onboarding.commitment.submit"),
    onPress: () => signUp.mutate({ email, password }),
    // Still disabled once signed up: the password is gone, and the route guard is leaving this screen.
    disabled: signUp.isSuccess,
    loading: signUp.isPending,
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
