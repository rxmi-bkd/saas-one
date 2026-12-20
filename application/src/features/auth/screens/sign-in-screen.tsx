import { Link } from "expo-router";
import type { TFunction } from "i18next";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View } from "react-native";
import { z } from "zod";

import { useAuthStore } from "@/features/auth/auth-store";
import { type ApiErrorKind, classifyApiError } from "@/shared/api/errors/classify-api-error";
import { Button } from "@/shared/components/button";
import { CreamLayout } from "@/shared/components/cream-layout";
import { FormTextInput } from "@/shared/components/form-text-input";
import { Logo } from "@/shared/components/logo";
import { useZodForm } from "@/shared/hooks/use-zod-form";
import { fontSizes, fontWeights, fonts, lineHeights, palette, radii, spacing, withOpacity } from "@/shared/theme";

const LOGO_SIZE = 72;

type SignInError = "invalidCredentials" | "network" | "other";

const SIGN_IN_ERRORS = {
  network: "network",
  unauthorized: "invalidCredentials",
  conflict: "other",
  tooManyRequests: "other",
  other: "other",
} as const satisfies Record<ApiErrorKind, SignInError>;

function toSignInError(error: unknown): SignInError {
  return SIGN_IN_ERRORS[classifyApiError(error)];
}

// The password has no minimum length: that rule belongs to sign up.
function createSignInSchema(t: TFunction) {
  const schema = z.object({
    email: z
      .string()
      .trim()
      .pipe(z.email(t("auth.signIn.email.invalid"))),
    password: z.string().min(1, t("auth.signIn.password.required")),
  });
  return schema;
}

type SignInForm = z.infer<ReturnType<typeof createSignInSchema>>;

function Header() {
  const { t } = useTranslation();

  return (
    <View style={styles.header}>
      <Logo size={LOGO_SIZE} surface="light" />
      <Text accessibilityRole="header" style={styles.title}>
        {t("auth.signIn.title")}
      </Text>
    </View>
  );
}

export function SignInScreen() {
  const { t } = useTranslation();
  const signIn = useAuthStore((state) => state.signIn);
  const [error, setError] = useState<SignInError | null>(null);

  const defaultValues: SignInForm = { email: "", password: "" };
  const { control, handleSubmit, formState } = useZodForm(createSignInSchema, defaultValues);
  const { isValid, isSubmitting } = formState;

  async function submit(values: SignInForm) {
    setError(null);
    try {
      await signIn(values.email, values.password);
    } catch (caught) {
      setError(toSignInError(caught));
    }
  }

  return (
    <CreamLayout>
      <Header />

      <View style={styles.card}>
        <FormTextInput
          control={control}
          name="email"
          surface="light"
          label={t("auth.signIn.email.label")}
          placeholder={t("auth.signIn.email.placeholder")}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          textContentType="emailAddress"
        />
        <FormTextInput
          control={control}
          name="password"
          surface="light"
          label={t("auth.signIn.password.label")}
          placeholder={t("auth.signIn.password.placeholder")}
          autoCapitalize="none"
          autoComplete="current-password"
          secureTextEntry
          textContentType="password"
        />

        <Link href={"/forgot-password"} style={styles.forgotPassword}>
          {t("auth.signIn.forgotPassword")}
        </Link>

        {error !== null ? <Text style={styles.error}>{t(`auth.signIn.errors.${error}`)}</Text> : null}

        <Button
          variant="forest"
          label={t("auth.signIn.submit")}
          onPress={() => void handleSubmit(submit)()}
          disabled={!isValid || isSubmitting}
        />
      </View>
    </CreamLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    gap: spacing.xs,
  },
  title: {
    marginTop: spacing.md,
    textAlign: "center",
    fontFamily: fonts.serif,
    fontSize: fontSizes["4xl"],
    lineHeight: lineHeights["4xl"],
    color: palette.forest700,
  },
  card: {
    gap: spacing.lg,
    padding: spacing.xl,
    borderRadius: radii["4xl"],
    borderWidth: 1,
    borderColor: palette.cream200,
    backgroundColor: palette.cream50,
    boxShadow: `0 20px 25px -5px ${withOpacity(palette.forest800, 0.1)}`,
  },
  forgotPassword: {
    alignSelf: "flex-end",
    fontSize: fontSizes.base,
    fontWeight: fontWeights.medium,
    color: palette.gold500,
  },
  error: {
    textAlign: "center",
    fontSize: fontSizes.sm,
    color: palette.danger600,
  },
});
