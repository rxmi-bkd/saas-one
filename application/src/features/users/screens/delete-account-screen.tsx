import { Stack, router, usePreventRemove } from "expo-router";
import type { TFunction } from "i18next";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { z } from "zod";

import { Button } from "@/components/button";
import { CreamLayout } from "@/components/cream-layout";
import { ErrorMessage } from "@/components/error-message";
import { FormTextInput } from "@/components/form-text-input";
import { Icon } from "@/components/icon";
import { RoundBadge } from "@/components/round-badge";
import { useAuthStore } from "@/features/auth/auth-store";
import { createRequiredPasswordRule } from "@/features/auth/credential-rules";
import { TextButton } from "@/features/users/components/text-button";
import { type PasswordError, toPasswordError } from "@/features/users/password-error";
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
  const deleteAccount = useAuthStore((state) => state.deleteAccount);
  const [error, setError] = useState<PasswordError | null>(null);

  const defaultValues: DeleteAccountForm = { password: "" };
  const { control, handleSubmit, formState } = useZodForm(createDeleteAccountSchema, defaultValues);
  const { isValid, isSubmitting } = formState;

  // Leaving while the request runs would not stop the deletion, so nothing leads out of the screen meanwhile: this
  // stops the header, Android back and the iOS swipe. Once signed out, it must not stop the route guard's redirect.
  const isLeavingBlocked = isSubmitting && isAuthenticated;
  usePreventRemove(isLeavingBlocked);

  // Shows the block: without this, the back button and the swipe would react and then do nothing.
  const headerOptions = { headerBackVisible: isLeavingBlocked ? false : undefined, gestureEnabled: !isLeavingBlocked };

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

  return (
    <CreamLayout align="top">
      <Stack.Screen options={headerOptions} />

      <RoundBadge variant="danger">
        <Icon name="trash" size={BADGE_ICON_SIZE} color={palette.cream50} />
      </RoundBadge>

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
