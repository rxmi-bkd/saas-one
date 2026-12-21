import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { fontWeights, palette, spacing, withOpacity } from "@/shared/theme";

const TAB_HEIGHT = 50;
const LABEL_FONT_SIZE = 10;
const ICON_SIZE = 26;

// The bottom tab bar: one button per tab, with the icon and title each tab sets in its options.
export function TabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const barStyle = [styles.bar, { paddingBottom: insets.bottom }];

  return (
    <View style={barStyle}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const focused = state.index === index;
        const color = focused ? palette.forest600 : palette.inkMuted;
        const labelStyle = [styles.label, { color }];
        const accessibilityState = { selected: focused };

        function onPress() {
          const tabPress = { type: "tabPress", target: route.key, canPreventDefault: true } as const;
          const event = emitter.emit(tabPress);
          if (!focused && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        }

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={accessibilityState}
            onPress={onPress}
            style={styles.tab}
          >
            {options.tabBarIcon?.({ focused, color, size: ICON_SIZE })}
            <Text style={labelStyle}>{options.title}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: withOpacity(palette.cream50, 0.95),
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.cream200,
  },
  tab: {
    flex: 1,
    height: TAB_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing["2xs"] / 2,
    paddingTop: spacing["2xs"],
  },
  label: {
    fontSize: LABEL_FONT_SIZE,
    fontWeight: fontWeights.medium,
  },
});
