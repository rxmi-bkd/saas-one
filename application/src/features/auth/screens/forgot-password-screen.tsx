import { Stack, router } from "expo-router";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { z } from "zod";

import { mapApiError } from "@/api/errors/classify-api-error";
import { Button } from "@/components/button";
import { CreamLayout } from "@/components/cream-layout";
import { ErrorMessage } from "@/components/error-message";
import { FormTextInput } from "@/components/form-text-input";
import { Icon } from "@/components/icon";
import { RoundBadge } from "@/components/round-badge";
import { ScreenTitles } from "@/components/screen-titles";
import { useSendForgottenPasswordEmail } from "@/features/auth/auth-mutations";
import { createEmailRule } from "@/features/auth/credential-rules";
import { useZodForm } from "@/hooks/use-zod-form";
import { palette, spacing } from "@/theme";

const BADGE_ICON_SIZE = 34;

type ForgotPasswordError = "network" | "tooManyRequests" | "other";

function toForgotPasswordError(error: unknown): ForgotPasswordError {
  return mapApiError<ForgotPasswordError>(error, { network: "network", tooManyRequests: "tooManyRequests" }, "other");
}

function createForgotPasswordSchema(t: TFunction) {
  const email = createEmailRule(t("auth.forgotPassword.email.invalid"));
  const shape = { email };
  const schema = z.object(shape);
  return schema;
}

type ForgotPasswordForm = z.infer<ReturnType<typeof createForgotPasswordSchema>>;

// Names Sign in rather than going "back", so it does not depend on how this screen was opened.
function backToSignIn() {
  router.dismissTo("/sign-in");
}

// The "Check your email" state, once the reset link is sent. Its title replaces the one of the header.
function Sent() {
  const { t } = useTranslation();

  return (
    <>
      <Stack.Screen options={{ title: "" }} />
      <RoundBadge variant="success">
        <Icon name="envelope" size={BADGE_ICON_SIZE} color={palette.gold300} />
      </RoundBadge>
      <ScreenTitles align="center" title={t("auth.forgotPassword.sent.title")} />
      <Button variant="forest" label={t("auth.forgotPassword.sent.backToSignIn")} onPress={backToSignIn} />
    </>
  );
}

export function ForgotPasswordScreen() {
  const { t } = useTranslation();
  const sendEmail = useSendForgottenPasswordEmail();
  const error = sendEmail.isError ? toForgotPasswordError(sendEmail.error) : null;

  const defaultValues: ForgotPasswordForm = { email: "" };
  const { control, handleSubmit, formState } = useZodForm(createForgotPasswordSchema, defaultValues);
  const { isValid } = formState;

  function submit(values: ForgotPasswordForm) {
    sendEmail.mutate(values);
  }

  const content =
    sendEmail.status === "success" ? (
      <Sent />
    ) : (
      <View style={styles.form}>
        <FormTextInput
          control={control}
          name="email"
          surface="light"
          label={t("auth.forgotPassword.email.label")}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          textContentType="emailAddress"
        />

        {error !== null ? <ErrorMessage message={t(`auth.forgotPassword.errors.${error}`)} /> : null}

        <Button
          variant="forest"
          label={t("auth.forgotPassword.submit")}
          onPress={() => void handleSubmit(submit)()}
          disabled={!isValid}
          loading={sendEmail.isPending}
        />
      </View>
    );

  return <CreamLayout>{content}</CreamLayout>;
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.lg,
  },
});
