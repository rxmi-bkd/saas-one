export const palette = {
  cream50: "#fdfaf4",
  cream100: "#f8f1e5",
  cream200: "#efe4d1",
  cream300: "#e3d4ba",
  forest500: "#4f7a63",
  forest600: "#3d6550",
  forest700: "#2f5241",
  forest800: "#234033",
  forest900: "#1a3026",
  gold200: "#f2e4c2",
  gold300: "#e6cf9c",
  gold400: "#d6b574",
  gold500: "#c19a52",
  gold600: "#a07d3a",
  ink: "#2d3a31",
  inkMuted: "#8a7f6c",
  danger50: "#fef2f2",
  danger300: "#fca5a5",
  danger400: "#f87171",
  danger500: "#ef4444",
  danger600: "#dc2626",
  danger700: "#b91c1c",
  danger800: "#991b1b",
  white: "#ffffff",
  black: "#000000",
  lockedIcon: "#6a776e",
} as const;

export type PaletteColor = keyof typeof palette;

export function withAlpha(hex: string, alpha: number): string {
  const red = parseInt(hex.slice(1, 3), 16);
  const green = parseInt(hex.slice(3, 5), 16);
  const blue = parseInt(hex.slice(5, 7), 16);
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

export const colors = {
  text: palette.ink,
  textMuted: palette.inkMuted,
  title: palette.forest700,
  link: palette.forest600,
  onDark: palette.cream50,
  onDarkMuted: withAlpha(palette.cream50, 0.75),
  linkOnDark: palette.gold300,
  surface: palette.cream50,
  surfacePressed: palette.cream100,
  inputFill: palette.cream100,
  inputBorder: palette.cream300,
  focusRing: palette.forest500,
  divider: palette.cream200,
  track: palette.cream200,
  goldRing: withAlpha(palette.gold300, 0.7),
  medallionRing: withAlpha(palette.gold200, 0.7),
  scrim: withAlpha(palette.forest900, 0.7),
} as const;
