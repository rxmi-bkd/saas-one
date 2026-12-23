import { useEffect } from "react";
import { AccessibilityInfo, Platform } from "react-native";

import { Text } from "@/components/text";
import { palette } from "@/theme";

type ErrorMessageProps = {
  message: string;
};

// Why a request failed, on the cream pages. Screen readers announce it when it appears or changes: Android through
// the live region, which iOS does not support, and iOS through an explicit announcement.
export function ErrorMessage({ message }: ErrorMessageProps) {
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
      style={{ textAlign: "center", color: palette.danger600 }}
    >
      {message}
    </Text>
  );
}
