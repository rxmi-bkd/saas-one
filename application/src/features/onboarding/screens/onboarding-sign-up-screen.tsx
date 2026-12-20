import { router } from "expo-router";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import { KeyboardAvoidingView, StyleSheet } from "react-native";
import { z } from "zod";

import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";
import { FormTextInput } from "@/shared/components/form-text-input";
import { useZodForm } from "@/shared/hooks/use-zod-form";

const MIN_PASSWORD_LENGTH = 8;

function createSignUpSchema(t: TFunction) {
  const schema = z.object({
    firstName: z.string().trim().min(1, t("onboarding.onboardingSignUp.firstName.required")),
    email: z
      .string()
      .trim()
      .pipe(z.email(t("onboarding.onboardingSignUp.email.invalid"))),
    password: z.string().min(MIN_PASSWORD_LENGTH, t("onboarding.onboardingSignUp.password.tooShort")),
  });
  return schema;
}

type SignUpForm = z.infer<ReturnType<typeof createSignUpSchema>>;

function goToNextQuestion() {
  router.push("/commitment");
}

export function OnboardingSignUpScreen() {
  const { t } = useTranslation();
  const firstName = useOnboardingStore((state) => state.firstName);
  const email = useOnboardingStore((state) => state.email);
  const password = useOnboardingStore((state) => state.password);
  const setFirstName = useOnboardingStore((state) => state.setFirstName);
  const setEmail = useOnboardingStore((state) => state.setEmail);
  const setPassword = useOnboardingStore((state) => state.setPassword);

  const defaultValues: SignUpForm = { firstName, email, password };
  const { control, handleSubmit, formState } = useZodForm(createSignUpSchema, defaultValues);
  const { isValid } = formState;

  function submit(values: SignUpForm) {
    setFirstName(values.firstName);
    setEmail(values.email);
    setPassword(values.password);
    goToNextQuestion();
  }

  const action = {
    label: t("onboarding.onboardingSignUp.submit"),
    onPress: handleSubmit(submit),
    disabled: !isValid,
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <OnboardingQuestionLayout title={t("onboarding.onboardingSignUp.title")} action={action}>
        <FormTextInput
          control={control}
          name="firstName"
          surface="dark"
          label={t("onboarding.onboardingSignUp.firstName.label")}
          placeholder={t("onboarding.onboardingSignUp.firstName.placeholder")}
          autoCapitalize="words"
          autoComplete="given-name"
          textContentType="givenName"
        />
        <FormTextInput
          control={control}
          name="email"
          surface="dark"
          label={t("onboarding.onboardingSignUp.email.label")}
          placeholder={t("onboarding.onboardingSignUp.email.placeholder")}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          textContentType="emailAddress"
        />
        <FormTextInput
          control={control}
          name="password"
          surface="dark"
          label={t("onboarding.onboardingSignUp.password.label")}
          placeholder={t("onboarding.onboardingSignUp.password.placeholder")}
          autoCapitalize="none"
          autoComplete="new-password"
          secureTextEntry
          textContentType="newPassword"
        />
      </OnboardingQuestionLayout>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
