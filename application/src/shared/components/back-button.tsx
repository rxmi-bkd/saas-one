import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { Pressable, type PressableProps, StyleSheet } from "react-native";
import Svg, { Path } from "react-native-svg";

import { palette, radii, withOpacity } from "@/shared/theme";

type BackButtonProps = Omit<PressableProps, "children" | "style"> & {
  // "dark" is for the deep green pages, "light" for the cream ones.
  surface?: "dark" | "light";
};

export const BACK_BUTTON_SIZE = 44;
const ICON_SIZE = 20;

function goBack() {
  router.back();
}

export function BackButton({ onPress = goBack, surface = "dark", ...props }: BackButtonProps) {
  const { t } = useTranslation();
  const buttonStyle = [styles.button, surfaceStyles[surface]];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t("common.back")}
      onPress={onPress}
      style={buttonStyle}
      {...props}
    >
      <Svg
        width={ICON_SIZE}
        height={ICON_SIZE}
        viewBox="0 0 24 24"
        fill="none"
        stroke={iconColors[surface]}
        strokeWidth={2}
      >
        <Path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: BACK_BUTTON_SIZE,
    height: BACK_BUTTON_SIZE,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
    borderWidth: 1,
  },
});

const surfaceStyles = StyleSheet.create({
  dark: {
    borderColor: withOpacity(palette.cream50, 0.2),
    backgroundColor: withOpacity(palette.cream50, 0.1),
  },
  light: {
    borderColor: palette.cream200,
    backgroundColor: palette.cream50,
  },
});

const iconColors = {
  dark: palette.cream50,
  light: palette.forest700,
};
