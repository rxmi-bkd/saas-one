import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useTranslation } from "react-i18next";

import { useCreamHeaderOptions } from "@/hooks/use-cream-header-options";

// Keeps Sign in under Forgot password opened directly, so its back button always has somewhere to go.
export const unstable_settings = { anchor: "sign-in" };

export default function AuthLayout() {
  const { t } = useTranslation();
  const screenOptions = useCreamHeaderOptions();

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={screenOptions}>
        <Stack.Screen name="sign-in" options={{ headerShown: false }} />
        {/* The anchor only covers a link that starts the app. This also covers one followed while the app is open. */}
        <Stack.Screen
          name="forgot-password"
          options={{ title: t("auth.forgotPassword.title") }}
          unstable_requiredScreensBelow={["sign-in"]}
        />
      </Stack>
    </>
  );
}
