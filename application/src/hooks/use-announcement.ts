import { useEffect } from "react";
import { AccessibilityInfo, Platform } from "react-native";

// Makes VoiceOver say a message when it appears or changes. Android does it through the live region of the element that
// shows the message (`accessibilityLiveRegion`), which iOS does not support.
export function useAnnouncement(message: string) {
  useEffect(() => {
    if (Platform.OS !== "ios") return;
    // Queued, so that it does not get lost behind what VoiceOver is already saying.
    const options = { queue: true };
    AccessibilityInfo.announceForAccessibilityWithOptions(message, options);
  }, [message]);
}
