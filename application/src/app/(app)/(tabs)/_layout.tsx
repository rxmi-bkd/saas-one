import { Tabs } from "expo-router/js-tabs";
import { useTranslation } from "react-i18next";
import type { ColorValue } from "react-native";

import { HomeIcon } from "@/shared/components/icons/home-icon";
import { ProfileIcon } from "@/shared/components/icons/profile-icon";
import { TabBar } from "@/shared/components/tab-bar";

const screenOptions = { headerShown: false };

export default function TabsLayout() {
  const { t } = useTranslation();

  const homeOptions = {
    title: t("tabs.home"),
    tabBarIcon: ({ color, size, focused }: TabIconProps) => <HomeIcon size={size} color={color} filled={focused} />,
  };
  const profileOptions = {
    title: t("tabs.profile"),
    tabBarIcon: ({ color, size, focused }: TabIconProps) => <ProfileIcon size={size} color={color} filled={focused} />,
  };

  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={screenOptions}>
      <Tabs.Screen name="index" options={homeOptions} />
      <Tabs.Screen name="profile" options={profileOptions} />
    </Tabs>
  );
}

type TabIconProps = { color: ColorValue; size: number; focused: boolean };
