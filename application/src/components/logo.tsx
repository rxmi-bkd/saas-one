import { View, type ViewStyle } from "react-native";

import { palette, withOpacity } from "@/theme";

import { Tasbih } from "./tasbih";

type LogoProps = {
  size: number;
  surface?: "dark" | "light";
};

const surfaces: Record<NonNullable<LogoProps["surface"]>, { container: ViewStyle; beadsColor: string }> = {
  dark: {
    container: {
      backgroundColor: withOpacity(palette.cream50, 0.1),
      borderColor: withOpacity(palette.gold400, 0.6),
      boxShadow: `0 25px 50px -12px ${withOpacity(palette.forest800, 0.4)}`,
    },
    beadsColor: palette.gold300,
  },
  light: {
    container: {
      backgroundColor: palette.cream50,
      borderColor: palette.gold300,
      boxShadow: `0 10px 15px -3px ${withOpacity(palette.gold500, 0.15)}`,
    },
    beadsColor: palette.gold500,
  },
};

export function Logo({ size, surface = "dark" }: LogoProps) {
  const { container, beadsColor } = surfaces[surface];
  const containerStyle: ViewStyle = {
    width: size,
    height: size,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: size / 2,
    borderWidth: 1,
    ...container,
  };

  return (
    <View style={containerStyle}>
      <Tasbih size={size / 2} color={beadsColor} />
    </View>
  );
}
