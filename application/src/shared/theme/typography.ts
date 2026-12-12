import { Platform, TextStyle } from "react-native";

import { palette } from "./colors";

export const fonts = {
  serif: Platform.select({
    ios: "Iowan Old Style",
    android: "serif",
    default: "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif",
  }),
} as const;

function serif(fontSize: number, leading: number): TextStyle {
  const style: TextStyle = {
    fontFamily: fonts.serif,
    fontSize,
    lineHeight: Math.round(fontSize * leading),
    color: palette.forest700,
  };
  return style;
}

function sans(fontSize: number, fontWeight: TextStyle["fontWeight"] = "400"): TextStyle {
  const style: TextStyle = { fontSize, fontWeight, color: palette.ink };
  return style;
}

const TIGHT = 1.25;
const SNUG = 1.375;

export const typography = {
  figure: serif(48, 1),
  displayLarge: serif(40, TIGHT),
  displayMedium: serif(36, TIGHT),
  displaySmall: serif(34, TIGHT),
  headlineLarge: serif(32, TIGHT),
  headlineMedium: serif(26, TIGHT),
  headlineSmall: serif(24, TIGHT),
  titleLarge: serif(22, TIGHT),
  titleMedium: serif(20, SNUG),
  quote: serif(17, SNUG),
  answer: sans(19, "600"),
  stat: sans(18, "700"),
  bodyLarge: sans(17),
  body: sans(16),
  bodySmall: sans(15),
  label: sans(14),
  caption: sans(13),
  micro: sans(12),
  tab: sans(10, "500"),
} as const satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;

export const fontWeights = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
} as const satisfies Record<string, TextStyle["fontWeight"]>;

export type FontWeight = keyof typeof fontWeights;
