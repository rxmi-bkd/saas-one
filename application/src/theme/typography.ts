import { Platform, type TextStyle } from "react-native";

const fonts = {
  serif: Platform.select({
    ios: "Iowan Old Style",
    android: "serif",
    default: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
  }),
} as const;

const fontSizes = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  "2xl": 24,
  "3xl": 30,
  "4xl": 36,
  "5xl": 48,
  "6xl": 60,
  "7xl": 72,
  "8xl": 96,
  "9xl": 128,
} as const;

const lineHeights = {
  xs: 16,
  sm: 20,
  base: 24,
  lg: 28,
  xl: 28,
  "2xl": 32,
  "3xl": 36,
  "4xl": 40,
  "5xl": 48,
  "6xl": 60,
  "7xl": 72,
  "8xl": 96,
  "9xl": 128,
} as const;

const fontWeights = {
  normal: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
} as const;

// The named text styles, for the Text component. A text input or a native header takes one through its style
// prop instead.
// A style sets a line height only where the design needs one: without it, the font decides.
export const textStyles = {
  display: { fontFamily: fonts.serif, fontSize: fontSizes["6xl"], lineHeight: lineHeights["6xl"] },
  title: { fontFamily: fonts.serif, fontSize: fontSizes["4xl"], lineHeight: lineHeights["4xl"] },
  headerTitle: { fontFamily: fonts.serif, fontSize: fontSizes.lg, fontWeight: fontWeights.semibold },
  heading: { fontFamily: fonts.serif, fontSize: fontSizes["3xl"] },
  quote: { fontFamily: fonts.serif, fontSize: fontSizes["2xl"], lineHeight: lineHeights["2xl"] },
  cardTitle: { fontFamily: fonts.serif, fontSize: 26, lineHeight: 32 },
  bannerTitle: { fontFamily: fonts.serif, fontSize: 22, lineHeight: 28 },
  question: { fontFamily: fonts.serif, fontSize: 19, lineHeight: 26 },

  body: { fontSize: fontSizes.lg },
  bodyMedium: { fontSize: fontSizes.lg, fontWeight: fontWeights.medium },
  bodySemibold: { fontSize: fontSizes.lg, fontWeight: fontWeights.semibold },
  bodyBold: { fontSize: fontSizes.lg, fontWeight: fontWeights.bold },
  // For a few lines of text on a card.
  cardBody: { fontSize: 17, lineHeight: 24 },
  cardNote: { fontSize: 15, lineHeight: 21 },
  // For a longer passage, with more air between its lines.
  passage: { fontSize: 17, lineHeight: 28 },
  // For a number that changes in place: its digits all have the same width.
  counter: { fontSize: 15, fontWeight: fontWeights.bold, fontVariant: ["tabular-nums"] },

  callout: { fontSize: fontSizes.base },
  calloutMedium: { fontSize: fontSizes.base, fontWeight: fontWeights.medium },
  calloutSemibold: { fontSize: fontSizes.base, fontWeight: fontWeights.semibold },

  caption: { fontSize: fontSizes.sm },
  captionMedium: { fontSize: fontSizes.sm, fontWeight: fontWeights.medium },
  finePrint: { fontSize: fontSizes.sm, lineHeight: lineHeights.base },
  overline: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    letterSpacing: 0.35,
    textTransform: "uppercase",
  },

  // Only for text nested in a sentence, which gives it its size and line height.
  emphasis: { fontWeight: fontWeights.semibold },
} as const satisfies Record<string, TextStyle>;

export type TextVariant = keyof typeof textStyles;
