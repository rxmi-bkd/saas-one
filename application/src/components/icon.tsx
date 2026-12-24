import { SymbolView, type SymbolViewProps } from "expo-symbols";
import bold from "expo-symbols/androidWeights/bold";
import { type ColorValue, Platform, useWindowDimensions } from "react-native";

// Each icon as an SF Symbol for iOS and a Material Symbol for Android.
const SYMBOLS = {
  check: { ios: "checkmark", android: "check" },
  chevronRight: { ios: "chevron.right", android: "chevron_right" },
  cross: { ios: "xmark", android: "close" },
  envelope: { ios: "envelope", android: "mail" },
  globe: { ios: "globe", android: "language" },
  padlock: { ios: "lock", android: "lock" },
  signOut: { ios: "rectangle.portrait.and.arrow.right", android: "logout" },
  trash: { ios: "trash", android: "delete" },
} satisfies Record<string, Required<Omit<Exclude<SymbolViewProps["name"], string>, "web">>>;

export type IconName = keyof typeof SYMBOLS;

const WEIGHTS = {
  regular: undefined,
  bold: { ios: "bold", android: bold },
} satisfies Record<string, SymbolViewProps["weight"]>;

type IconProps = {
  name: IconName;
  size: number;
  color: ColorValue;
  // "bold" is for the marks of an answer or of a done Episode.
  weight?: keyof typeof WEIGHTS;
};

// SF Symbols fill their frame, while Material Symbols keep a margin inside it. This gives both the same margin.
const GLYPH_RATIO = Platform.OS === "ios" ? 0.8 : 1;

// A generic icon in the style of the platform. It is decorative: the text beside it carries the meaning.
export function Icon({ name, size, color, weight = "regular" }: IconProps) {
  const { fontScale } = useWindowDimensions();
  const glyphSize = size * GLYPH_RATIO;
  const style = { width: glyphSize, height: glyphSize, margin: (size - glyphSize) / 2 };

  return (
    <SymbolView
      name={SYMBOLS[name]}
      weight={WEIGHTS[weight]}
      // Android draws the icon as text, which would outgrow the frame with large system text.
      size={glyphSize / fontScale}
      tintColor={color}
      style={style}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    />
  );
}
