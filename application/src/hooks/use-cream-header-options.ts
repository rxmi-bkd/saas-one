import type { NativeStackNavigationOptions } from "expo-router";
import { useTranslation } from "react-i18next";

import { palette, textStyles } from "@/theme";

// The native header of the cream pages, for the layout of a Stack: each screen adds its own title.
// It stays opaque with a title of the standard size, because a header background hides large titles on iOS 26.
export function useCreamHeaderOptions(): NativeStackNavigationOptions {
  const { t } = useTranslation();

  return {
    headerStyle: { backgroundColor: palette.cream50 },
    headerTintColor: palette.forest700,
    headerTitleStyle: { ...textStyles.headerTitle, color: palette.forest700 },
    headerShadowVisible: false,
    // Only the arrow shows. iOS still uses the label for screen readers and the long press menu, where it
    // would otherwise be the route name of the screen below.
    headerBackButtonDisplayMode: "minimal",
    headerBackTitle: t("common.back"),
  };
}
