import { router, usePreventRemove } from "expo-router";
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
import { TextButton } from "@/components/text-button";
import { useAuthStore } from "@/features/auth/auth-store";
import { createRequiredPasswordRule } from "@/features/auth/credential-rules";
import { toPasswordError } from "@/features/users/password-error";
import { useDeleteAccount } from "@/features/users/user-mutations";
import { useZodForm } from "@/hooks/use-zod-form";
import { palette, spacing } from "@/theme";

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
  const deleteAccount = useDeleteAccount();
  const error = deleteAccount.isError ? toPasswordError(deleteAccount.error) : null;

  const defaultValues: DeleteAccountForm = { password: "" };
  const { control, handleSubmit, formState } = useZodForm(createDeleteAccountSchema, defaultValues);
  const { isValid } = formState;

  // Leaving while the request runs would not stop the deletion, so nothing leads out of the screen meanwhile: this
  // stops Android back and the iOS swipe. Once signed out, it must not stop the route guard's redirect.
  usePreventRemove(deleteAccount.isPending && isAuthenticated);

  // The route guard leaves this screen for the welcome screen once the account is deleted.
  function submit(values: DeleteAccountForm) {
    deleteAccount.mutate(values);
  }

  const header = <BackButton surface="light" disabled={deleteAccount.isPending} />;

  return (
    <CreamLayout header={header} align="top">
      <RoundBadge variant="danger">
        <Icon name="trash" size={BADGE_ICON_SIZE} color={palette.cream50} />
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
          disabled={!isValid}
          loading={deleteAccount.isPending}
        />
        <TextButton
          variant="forest"
          label={t("deleteAccount.cancel")}
          onPress={() => router.back()}
          disabled={deleteAccount.isPending}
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
