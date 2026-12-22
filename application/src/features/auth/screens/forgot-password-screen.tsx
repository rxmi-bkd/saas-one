import { router } from "expo-router";
import type { TFunction } from "i18next";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { z } from "zod";

import { sendForgottenPasswordEmail } from "@/features/auth/auth-api";
import { createEmailRule } from "@/features/auth/credential-rules";
import { mapApiError } from "@/shared/api/errors/classify-api-error";
import { BackButton } from "@/shared/components/back-button";
import { Button } from "@/shared/components/button";
import { CreamLayout } from "@/shared/components/cream-layout";
import { ErrorMessage } from "@/shared/components/error-message";
import { FormTextInput } from "@/shared/components/form-text-input";
import { EnvelopeIcon } from "@/shared/components/icons/envelope-icon";
import { RoundBadge } from "@/shared/components/round-badge";
import { ScreenTitles } from "@/shared/components/screen-titles";
import { useZodForm } from "@/shared/hooks/use-zod-form";
import { palette, spacing } from "@/shared/theme";

const BADGE_ICON_SIZE = 34;

type ForgotPasswordError = "network" | "tooManyRequests" | "other";

type Status = { kind: "idle" } | { kind: "failed"; error: ForgotPasswordError } | { kind: "sent" };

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
        <EnvelopeIcon size={BADGE_ICON_SIZE} color={palette.gold300} />
      </RoundBadge>
      <ScreenTitles align="center" title={t("auth.forgotPassword.sent.title")} />
      <Button variant="forest" label={t("auth.forgotPassword.sent.backToSignIn")} onPress={backToSignIn} />
    </>
  );
}

export function ForgotPasswordScreen() {
  const { t } = useTranslation();
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const defaultValues: ForgotPasswordForm = { email: "" };
  const { control, handleSubmit, formState } = useZodForm(createForgotPasswordSchema, defaultValues);
  const { isValid, isSubmitting } = formState;

  async function submit(values: ForgotPasswordForm) {
    setStatus({ kind: "idle" });
    try {
      await sendForgottenPasswordEmail(values.email);
      setStatus({ kind: "sent" });
    } catch (caught) {
      setStatus({ kind: "failed", error: toForgotPasswordError(caught) });
    }
  }

  const header = <BackButton surface="light" />;
  const content =
    status.kind === "sent" ? (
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

          {status.kind === "failed" ? <ErrorMessage message={t(`auth.forgotPassword.errors.${status.error}`)} /> : null}

          <Button
            variant="forest"
            label={t("auth.forgotPassword.submit")}
            onPress={() => void handleSubmit(submit)()}
            disabled={!isValid || isSubmitting}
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
