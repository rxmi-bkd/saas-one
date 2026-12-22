import { router } from "expo-router";
import type { TFunction } from "i18next";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { z } from "zod";

import { createNewPasswordRule, createRequiredPasswordRule } from "@/features/auth/credential-rules";
import { type PasswordError, toPasswordError } from "@/features/users/password-error";
import { changePassword } from "@/features/users/users-api";
import { BackButton } from "@/shared/components/back-button";
import { Button } from "@/shared/components/button";
import { CreamLayout } from "@/shared/components/cream-layout";
import { ErrorMessage } from "@/shared/components/error-message";
import { FormTextInput } from "@/shared/components/form-text-input";
import { CheckIcon } from "@/shared/components/icons/check-icon";
import { RoundBadge } from "@/shared/components/round-badge";
import { ScreenTitles } from "@/shared/components/screen-titles";
import { useZodForm } from "@/shared/hooks/use-zod-form";
import { palette, spacing } from "@/shared/theme";

const BADGE_ICON_SIZE = 34;

type Status = { kind: "idle" } | { kind: "failed"; error: PasswordError } | { kind: "updated" };

const IDLE: Status = { kind: "idle" };
const UPDATED: Status = { kind: "updated" };

function createChangePasswordSchema(t: TFunction) {
  const newPasswordMessages = {
    blank: t("changePassword.newPassword.blank"),
    tooShort: t("changePassword.newPassword.tooShort"),
    tooLong: t("changePassword.newPassword.tooLong"),
    tooManyBytes: t("changePassword.newPassword.tooManyBytes"),
  };
  const shape = {
    currentPassword: createRequiredPasswordRule(t("changePassword.currentPassword.required")),
    newPassword: createNewPasswordRule(newPasswordMessages),
    confirmation: z.string(),
  };
  const mismatch = { path: ["confirmation"], message: t("changePassword.confirmation.mismatch") };
  const schema = z.object(shape).refine((form) => form.confirmation === form.newPassword, mismatch);
  return schema;
}

type ChangePasswordForm = z.infer<ReturnType<typeof createChangePasswordSchema>>;

// Not a plain "back": opened by a direct link, this screen has the Home tab under it.
function backToProfile() {
  router.dismissTo("/profile");
}

// The "Password updated" state, once the new password is set.
function Updated() {
  const { t } = useTranslation();

  return (
    <>
      <RoundBadge variant="success">
        <CheckIcon size={BADGE_ICON_SIZE} color={palette.gold300} />
      </RoundBadge>
      <ScreenTitles align="center" title={t("changePassword.updated.title")} />
      <Button variant="forest" label={t("changePassword.updated.backToProfile")} onPress={backToProfile} />
    </>
  );
}

export function ChangePasswordScreen() {
  const { t } = useTranslation();
  const [status, setStatus] = useState<Status>(IDLE);

  const defaultValues: ChangePasswordForm = { currentPassword: "", newPassword: "", confirmation: "" };
  const { control, handleSubmit, formState } = useZodForm(createChangePasswordSchema, defaultValues);
  const { isValid, isSubmitting } = formState;

  async function submit(values: ChangePasswordForm) {
    setStatus(IDLE);
    try {
      await changePassword(values.currentPassword, values.newPassword);
      setStatus(UPDATED);
    } catch (caught) {
      const failed: Status = { kind: "failed", error: toPasswordError(caught) };
      setStatus(failed);
    }
  }

  const header = <BackButton surface="light" />;
  const content =
    status.kind === "updated" ? (
      <Updated />
    ) : (
      <>
        <ScreenTitles title={t("changePassword.title")} />

        <View style={styles.form}>
          <FormTextInput
            control={control}
            name="currentPassword"
            surface="light"
            label={t("changePassword.currentPassword.label")}
            autoCapitalize="none"
            autoComplete="current-password"
            secureTextEntry
            textContentType="password"
          />
          <FormTextInput
            control={control}
            name="newPassword"
            revalidates="confirmation"
            surface="light"
            label={t("changePassword.newPassword.label")}
            placeholder={t("changePassword.newPassword.placeholder")}
            placeholderTextColor={palette.inkMuted}
            autoCapitalize="none"
            autoComplete="new-password"
            secureTextEntry
            textContentType="newPassword"
          />
          <FormTextInput
            control={control}
            name="confirmation"
            surface="light"
            label={t("changePassword.confirmation.label")}
            autoCapitalize="none"
            autoComplete="new-password"
            secureTextEntry
            textContentType="newPassword"
          />

          {status.kind === "failed" ? <ErrorMessage message={t(`changePassword.errors.${status.error}`)} /> : null}

          <Button
            variant="forest"
            label={t("changePassword.submit")}
            onPress={() => void handleSubmit(submit)()}
            disabled={!isValid || isSubmitting}
          />
        </View>
      </>
    );

  return (
    <CreamLayout header={header} align="top">
      {content}
    </CreamLayout>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.lg,
  },
});
