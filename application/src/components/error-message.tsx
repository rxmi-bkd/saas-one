import { useEffect } from "react";
import { AccessibilityInfo, Platform } from "react-native";

import { Text } from "@/components/text";
import { palette } from "@/theme";

type ErrorMessageProps = {
  message: string;
  // The color of the page behind the message.
  background?: "cream" | "forest";
};

const colors: Record<NonNullable<ErrorMessageProps["background"]>, string> = {
  cream: palette.danger600,
  forest: palette.danger300,
};

// Why a request failed. Screen readers announce it when it appears or changes: Android through
// the live region, which iOS does not support, and iOS through an explicit announcement.
export function ErrorMessage({ message, background = "cream" }: ErrorMessageProps) {
  useEffect(() => {
    if (Platform.OS !== "ios") return;
    // Queued, so that it does not get lost behind what VoiceOver is already saying.
    const options = { queue: true };
    AccessibilityInfo.announceForAccessibilityWithOptions(message, options);
  }, [message]);

  return (
    <Text
      variant="caption"
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={{ textAlign: "center", color: colors[background] }}
    >
      {message}
    </Text>
  );
}
