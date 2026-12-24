import { Stack } from "expo-router";
import { useTranslation } from "react-i18next";

import { useCreamHeaderOptions } from "@/hooks/use-cream-header-options";

// Keeps the tabs under a screen opened directly, so its back button always has somewhere to go.
export const unstable_settings = { anchor: "(tabs)" };

// The signed-in area: the tabs, and the screens that open above them without the tab bar.
export default function AppLayout() {
  const { t } = useTranslation();
  const screenOptions = useCreamHeaderOptions();

  return (
    <Stack screenOptions={screenOptions}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="episodes/[prophetStoryId]/[episodeNumber]" options={{ headerShown: false }} />
      <Stack.Screen name="language" options={{ title: t("language.title") }} />
      <Stack.Screen name="change-password" options={{ title: t("changePassword.title") }} />
      <Stack.Screen name="delete-account" options={{ title: t("deleteAccount.title") }} />
    </Stack>
  );
}
