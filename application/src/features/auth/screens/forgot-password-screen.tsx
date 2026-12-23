import { router } from "expo-router";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { z } from "zod";

import { mapApiError } from "@/api/errors/classify-api-error";
import { BackButton } from "@/components/back-button";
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

// Not a plain "back": opened by a direct link, this screen may not have Sign in under it.
function backToSignIn() {
  router.dismissTo("/sign-in");
}

// The "Check your email" state, once the reset link is sent.
function Sent() {
  const { t } = useTranslation();

  return (
    <>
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

  const header = <BackButton surface="light" />;
  const content =
    sendEmail.status === "success" ? (
      <Sent />
    ) : (
      <>
        <ScreenTitles align="center" title={t("auth.forgotPassword.title")} />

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
      </>
    );

  return <CreamLayout header={header}>{content}</CreamLayout>;
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.lg,
  },
});
