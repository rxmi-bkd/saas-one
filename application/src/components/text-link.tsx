import { type Href, router } from "expo-router";
import type { ReactNode } from "react";
import { Pressable, type PressableStateCallbackType, type ViewStyle } from "react-native";

import { pressedOpacity, spacing } from "@/theme";
import { vibrateForButton } from "@/utils/vibrate";

type TextLinkProps = {
  href: Href;
  align: "center" | "end";
  // The Text to show. All of it can be tapped.
  children: ReactNode;
};

const alignStyles: Record<TextLinkProps["align"], ViewStyle> = {
  center: { alignSelf: "center" },
  end: { alignSelf: "flex-end" },
};

// A line of text that opens another screen. Unlike the Link of Expo Router, which only takes a fixed style, it dims
// while pressed.
export function TextLink({ href, align, children }: TextLinkProps) {
  const linkStyle = ({ pressed }: PressableStateCallbackType): ViewStyle => ({
    // The padding enlarges the touch target to at least 48, and the negative margin keeps it out of the layout.
    paddingVertical: spacing.md,
    marginVertical: -spacing.md,
    opacity: pressed ? pressedOpacity : 1,
    ...alignStyles[align],
  });

  function press() {
    vibrateForButton();
    router.navigate(href);
  }

  return (
    <Pressable accessibilityRole="link" onPress={press} style={linkStyle}>
      {children}
    </Pressable>
  );
}
