import { useEffect } from "react";
import { AccessibilityInfo, Platform, StyleSheet, Text } from "react-native";

import { fontSizes, palette } from "@/shared/theme";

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
    <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.message}>
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  message: {
    textAlign: "center",
    fontSize: fontSizes.sm,
    color: palette.danger600,
  },
});
