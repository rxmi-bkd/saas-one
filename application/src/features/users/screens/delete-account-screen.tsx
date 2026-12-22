import { router, usePreventRemove } from "expo-router";
import type { TFunction } from "i18next";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { z } from "zod";

import { useAuthStore } from "@/features/auth/auth-store";
import { createRequiredPasswordRule } from "@/features/auth/credential-rules";
import { type PasswordError, toPasswordError } from "@/features/users/password-error";
import { BackButton } from "@/shared/components/back-button";
import { Button } from "@/shared/components/button";
import { CreamLayout } from "@/shared/components/cream-layout";
import { ErrorMessage } from "@/shared/components/error-message";
import { FormTextInput } from "@/shared/components/form-text-input";
import { TrashIcon } from "@/shared/components/icons/trash-icon";
import { RoundBadge } from "@/shared/components/round-badge";
import { ScreenTitles } from "@/shared/components/screen-titles";
import { TextButton } from "@/shared/components/text-button";
import { useZodForm } from "@/shared/hooks/use-zod-form";
import { palette, spacing } from "@/shared/theme";

const BADGE_ICON_SIZE = 34;

function createDeleteAccountSchema(t: TFunction) {
  const password = createRequiredPasswordRule(t("deleteAccount.password.required"));
  const shape = { password };
  const schema = z.object(shape);
  return schema;
}

type DeleteAccountForm = z.infer<ReturnType<typeof createDeleteAccountSchema>>;

export function DeleteAccountScreen() {
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const deleteAccount = useAuthStore((state) => state.deleteAccount);
  const [error, setError] = useState<PasswordError | null>(null);

  const defaultValues: DeleteAccountForm = { password: "" };
  const { control, handleSubmit, formState } = useZodForm(createDeleteAccountSchema, defaultValues);
  const { isValid, isSubmitting } = formState;

  // Leaving while the request runs would not stop the deletion, so nothing leads out of the screen meanwhile: this
  // stops Android back and the iOS swipe. Once signed out, it must not stop the route guard's redirect.
  usePreventRemove(isSubmitting && isAuthenticated);

  // The route guard leaves this screen for the welcome screen once the account is deleted.
  async function submit(values: DeleteAccountForm) {
    setError(null);
    try {
      await deleteAccount(values.password);
    } catch (caught) {
      const passwordError = toPasswordError(caught);
      setError(passwordError);
    }
  }

  const header = <BackButton surface="light" disabled={isSubmitting} />;

  return (
    <CreamLayout header={header} align="top">
      <RoundBadge variant="danger">
        <TrashIcon size={BADGE_ICON_SIZE} color={palette.cream50} />
      </RoundBadge>

      <ScreenTitles align="center" title={t("deleteAccount.title")} />

      <View style={styles.form}>
        <FormTextInput
          control={control}
          name="password"
          surface="light"
          label={t("deleteAccount.password.label")}
          autoCapitalize="none"
          autoComplete="current-password"
          secureTextEntry
          textContentType="password"
        />

        {error !== null ? <ErrorMessage message={t(`deleteAccount.errors.${error}`)} /> : null}

        <Button
          variant="danger"
          label={t("deleteAccount.submit")}
          onPress={() => void handleSubmit(submit)()}
          disabled={!isValid || isSubmitting}
        />
        <TextButton
          variant="forest"
          label={t("deleteAccount.cancel")}
          onPress={() => router.back()}
          disabled={isSubmitting}
        />
      </View>
    </CreamLayout>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.lg,
  },
});
