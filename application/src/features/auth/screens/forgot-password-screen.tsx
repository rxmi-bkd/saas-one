import type { TFunction } from "i18next";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View } from "react-native";
import { z } from "zod";

import { sendForgottenPasswordEmail } from "@/features/auth/auth-api";
import { mapApiError } from "@/shared/api/errors/classify-api-error";
import { BackButton } from "@/shared/components/back-button";
import { Button } from "@/shared/components/button";
import { CreamLayout } from "@/shared/components/cream-layout";
import { FormTextInput } from "@/shared/components/form-text-input";
import { useZodForm } from "@/shared/hooks/use-zod-form";
import { fontSizes, fontWeights, fonts, lineHeights, palette, spacing } from "@/shared/theme";

type ForgotPasswordError = "network" | "tooManyRequests" | "other";

type Status = { kind: "idle" } | { kind: "failed"; error: ForgotPasswordError } | { kind: "sent"; email: string };

function toForgotPasswordError(error: unknown): ForgotPasswordError {
  return mapApiError<ForgotPasswordError>(error, { network: "network", tooManyRequests: "tooManyRequests" }, "other");
}

function createForgotPasswordSchema(t: TFunction) {
  const invalidMessage = t("auth.forgotPassword.email.invalid");
  const validEmail = z.email(invalidMessage);
  const email = z.string().trim().pipe(validEmail);
  const shape = { email };
  const schema = z.object(shape);
  return schema;
}

type ForgotPasswordForm = z.infer<ReturnType<typeof createForgotPasswordSchema>>;

type SentProps = {
  email: string;
};

// The "Check your email" state: the address the reset link went to.
function Sent({ email }: SentProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.titles}>
      <Text accessibilityRole="header" style={styles.title}>
        {t("auth.forgotPassword.sent.title")}
      </Text>
      <Text style={styles.subtitle}>
        {t("auth.forgotPassword.sent.message")} <Text style={styles.email}>{email}</Text>.
      </Text>
    </View>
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
      setStatus({ kind: "sent", email: values.email });
    } catch (caught) {
      setStatus({ kind: "failed", error: toForgotPasswordError(caught) });
    }
  }

  const header = <BackButton surface="light" />;
  const content =
    status.kind === "sent" ? (
      <Sent email={status.email} />
    ) : (
      <>
        <View style={styles.titles}>
          <Text accessibilityRole="header" style={styles.title}>
            {t("auth.forgotPassword.title")}
          </Text>
          <Text style={styles.subtitle}>{t("auth.forgotPassword.subtitle")}</Text>
        </View>

        <View style={styles.form}>
          <FormTextInput
            control={control}
            name="email"
            surface="light"
            label={t("auth.forgotPassword.email.label")}
            placeholder={t("auth.forgotPassword.email.placeholder")}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            textContentType="emailAddress"
          />

          {status.kind === "failed" ? (
            <Text accessibilityRole="alert" style={styles.error}>
              {t(`auth.forgotPassword.errors.${status.error}`)}
            </Text>
          ) : null}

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
  titles: {
    alignItems: "center",
    gap: spacing.xs,
  },
  title: {
    textAlign: "center",
    fontFamily: fonts.serif,
    fontSize: fontSizes["4xl"],
    lineHeight: lineHeights["4xl"],
    color: palette.forest700,
  },
  subtitle: {
    textAlign: "center",
    fontSize: fontSizes.lg,
    color: palette.inkMuted,
  },
  email: {
    fontWeight: fontWeights.semibold,
    color: palette.ink,
  },
  form: {
    gap: spacing.lg,
  },
  error: {
    textAlign: "center",
    fontSize: fontSizes.sm,
    color: palette.danger600,
  },
});
