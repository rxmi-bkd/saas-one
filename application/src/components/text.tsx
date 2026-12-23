import { Text as NativeText, type TextProps as NativeTextProps } from "react-native";

import { type TextVariant, textStyles } from "@/theme";

type TextProps = NativeTextProps & {
  variant: TextVariant;
};

// The text of the app, in one of the named text styles. The style prop is for color, alignment and layout.
export function Text({ variant, style, ...props }: TextProps) {
  return <NativeText {...props} style={[textStyles[variant], style]} />;
}
