import { NativeTabs } from "expo-router/native-tabs";
import { useTranslation } from "react-i18next";

import { palette } from "@/theme";
import { vibrateForButton } from "@/utils/vibrate";

const iconColor = { default: palette.inkMuted, selected: palette.forest600 };
const labelStyle = { default: { color: palette.inkMuted }, selected: { color: palette.forest600 } };

// The platform's own tab bar. On Android, any colour left out would come from the User's wallpaper.
// From iOS 26 the system draws the bar and ignores its background. Before that, the bar would turn
// transparent over Home and Profile, because iOS finds no ScrollView as their first view.
export default function TabsLayout() {
  const { t } = useTranslation();
  const screenListeners = { tabPress: vibrateForButton };

  return (
    <NativeTabs
      screenListeners={screenListeners}
      tintColor={palette.forest600}
      iconColor={iconColor}
      labelStyle={labelStyle}
      backgroundColor={palette.cream50}
      shadowColor={palette.cream200}
      indicatorColor={palette.cream200}
      rippleColor={palette.cream300}
      disableTransparentOnScrollEdge
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon sf={{ default: "house", selected: "house.fill" }} md="home" />
        <NativeTabs.Trigger.Label>{t("tabs.home")}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Icon sf={{ default: "person", selected: "person.fill" }} md="person" />
        <NativeTabs.Trigger.Label>{t("tabs.profile")}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
