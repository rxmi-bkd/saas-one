import { router } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet } from "react-native";

import {
  EnvelopeIcon,
  EyeIcon,
  EyeOffIcon,
  PadlockIcon,
  PersonIcon,
} from "@/features/onboarding/components/field-icons";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { OnboardingTextField } from "@/features/onboarding/components/onboarding-text-field";
import {
  MIN_PASSWORD_LENGTH,
  isValidEmail,
  isValidFirstName,
  isValidPassword,
} from "@/features/onboarding/models/sign-up";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";

function goToNextQuestion() {
  router.push("/plan-ready");
}

export function SignUpScreen() {
  const { t } = useTranslation();
  const setAccountDetails = useOnboardingStore((state) => state.setAccountDetails);

  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  // The password stays in this screen: it is never kept in the onboarding store, nor on the device.
  const [password, setPassword] = useState("");
  const [isPasswordShown, setIsPasswordShown] = useState(false);

  const isValid = isValidFirstName(firstName) && isValidEmail(email) && isValidPassword(password);

  function createAccount() {
    setAccountDetails(firstName.trim(), email.trim());
    goToNextQuestion();
  }

  function togglePassword() {
    setIsPasswordShown((isShown) => !isShown);
  }

  const action = {
    label: t("onboarding.signUp.submit"),
    onPress: createAccount,
    disabled: !isValid,
  };

  const passwordToggle = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t(isPasswordShown ? "onboarding.signUp.hidePassword" : "onboarding.signUp.showPassword")}
      onPress={togglePassword}
      style={styles.toggle}
    >
      {isPasswordShown ? <EyeOffIcon /> : <EyeIcon />}
    </Pressable>
  );

  return (
    <OnboardingQuestionLayout
      title={t("onboarding.signUp.title")}
      subtitle={t("onboarding.signUp.subtitle")}
      action={action}
    >
      <OnboardingTextField
        label={t("onboarding.signUp.firstName")}
        placeholder={t("onboarding.signUp.firstNamePlaceholder")}
        leading={<PersonIcon />}
        value={firstName}
        onChangeText={setFirstName}
        autoCapitalize="words"
        autoComplete="given-name"
        textContentType="givenName"
      />
      <OnboardingTextField
        label={t("onboarding.signUp.email")}
        placeholder={t("onboarding.signUp.emailPlaceholder")}
        leading={<EnvelopeIcon />}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        autoCorrect={false}
        textContentType="emailAddress"
      />
      <OnboardingTextField
        label={t("onboarding.signUp.password")}
        placeholder={t("onboarding.signUp.passwordPlaceholder", { count: MIN_PASSWORD_LENGTH })}
        leading={<PadlockIcon />}
        trailing={passwordToggle}
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!isPasswordShown}
        autoCapitalize="none"
        autoComplete="new-password"
        autoCorrect={false}
        textContentType="newPassword"
      />
    </OnboardingQuestionLayout>
  );
}

const styles = StyleSheet.create({
  toggle: {
    padding: 4,
  },
});
