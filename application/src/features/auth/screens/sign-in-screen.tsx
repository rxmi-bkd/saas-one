import { Link } from "expo-router";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import { View } from "react-native";
import { z } from "zod";

import { mapApiError } from "@/api/errors/classify-api-error";
import { Button } from "@/components/button";
import { CreamLayout } from "@/components/cream-layout";
import { ErrorMessage } from "@/components/error-message";
import { FormTextInput } from "@/components/form-text-input";
import { Logo } from "@/components/logo";
import { ScreenTitles } from "@/components/screen-titles";
import { useSignIn } from "@/features/auth/auth-mutations";
import { createEmailRule, createRequiredPasswordRule } from "@/features/auth/credential-rules";
import { useZodForm } from "@/hooks/use-zod-form";
import { palette, radii, spacing, textStyles, withOpacity } from "@/theme";

const LOGO_SIZE = 72;

type SignInError = "invalidCredentials" | "network" | "other";

function toSignInError(error: unknown): SignInError {
  return mapApiError<SignInError>(error, { network: "network", unauthorized: "invalidCredentials" }, "other");
}

function createSignInSchema(t: TFunction) {
  const schema = z.object({
    email: createEmailRule(t("auth.signIn.email.invalid")),
    password: createRequiredPasswordRule(t("auth.signIn.password.required")),
  });
  return schema;
}

type SignInForm = z.infer<ReturnType<typeof createSignInSchema>>;

function Header() {
  const { t } = useTranslation();

  return (
    <View style={{ alignItems: "center", gap: spacing.xl }}>
      <Logo size={LOGO_SIZE} surface="light" />
      <ScreenTitles align="center" title={t("auth.signIn.title")} />
    </View>
  );
}

export function SignInScreen() {
  const { t } = useTranslation();
  const signIn = useSignIn();
  const error = signIn.isError ? toSignInError(signIn.error) : null;

  const defaultValues: SignInForm = { email: "", password: "" };
  const { control, handleSubmit, formState } = useZodForm(createSignInSchema, defaultValues);
  const { isValid } = formState;

  function submit(values: SignInForm) {
    signIn.mutate(values);
  }

  return (
    <CreamLayout>
      <Header />

      <View
        style={{
          gap: spacing.lg,
          padding: spacing.xl,
          borderRadius: radii["4xl"],
          borderWidth: 1,
          borderColor: palette.cream200,
          backgroundColor: palette.cream50,
          boxShadow: `0 20px 25px -5px ${withOpacity(palette.forest800, 0.1)}`,
        }}
      >
        <FormTextInput
          control={control}
          name="email"
          surface="light"
          label={t("auth.signIn.email.label")}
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
          autoCapitalize="none"
          autoComplete="current-password"
          secureTextEntry
          textContentType="password"
        />

        <Link
          href={"/forgot-password"}
          // The padding enlarges the touch target to at least 48, and the negative margin keeps the layout as it was.
          style={[
            textStyles.calloutMedium,
            {
              alignSelf: "flex-end",
              paddingVertical: spacing.md,
              marginVertical: -spacing.md,
              color: palette.gold500,
            },
          ]}
        >
          {t("auth.signIn.forgotPassword")}
        </Link>

        {error !== null ? <ErrorMessage message={t(`auth.signIn.errors.${error}`)} /> : null}

        <Button
          variant="forest"
          label={t("auth.signIn.submit")}
          onPress={() => void handleSubmit(submit)()}
          disabled={!isValid}
          loading={signIn.isPending}
        />
      </View>
    </CreamLayout>
  );
}
