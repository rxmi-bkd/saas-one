import { router } from "expo-router";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { z } from "zod";

import { BackButton } from "@/components/back-button";
import { Button } from "@/components/button";
import { CreamLayout } from "@/components/cream-layout";
import { ErrorMessage } from "@/components/error-message";
import { FormTextInput } from "@/components/form-text-input";
import { Icon } from "@/components/icon";
import { RoundBadge } from "@/components/round-badge";
import { ScreenTitles } from "@/components/screen-titles";
import { createNewPasswordRule, createRequiredPasswordRule } from "@/features/auth/credential-rules";
import { toPasswordError } from "@/features/users/password-error";
import { useChangePassword } from "@/features/users/user-mutations";
import { useZodForm } from "@/hooks/use-zod-form";
import { palette, spacing } from "@/theme";

const BADGE_ICON_SIZE = 34;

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
        <Icon name="check" size={BADGE_ICON_SIZE} color={palette.gold300} />
      </RoundBadge>
      <ScreenTitles align="center" title={t("changePassword.updated.title")} />
      <Button variant="forest" label={t("changePassword.updated.backToProfile")} onPress={backToProfile} />
    </>
  );
}

export function ChangePasswordScreen() {
  const { t } = useTranslation();
  const changePassword = useChangePassword();
  const error = changePassword.isError ? toPasswordError(changePassword.error) : null;

  const defaultValues: ChangePasswordForm = { currentPassword: "", newPassword: "", confirmation: "" };
  const { control, handleSubmit, formState } = useZodForm(createChangePasswordSchema, defaultValues);
  const { isValid } = formState;

  function submit(values: ChangePasswordForm) {
    changePassword.mutate({ oldPassword: values.currentPassword, newPassword: values.newPassword });
  }

  const header = <BackButton surface="light" />;
  const content =
    changePassword.status === "success" ? (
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

          {error !== null ? <ErrorMessage message={t(`changePassword.errors.${error}`)} /> : null}

          <Button
            variant="forest"
            label={t("changePassword.submit")}
            onPress={() => void handleSubmit(submit)()}
            disabled={!isValid}
            loading={changePassword.isPending}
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
