import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

const ANDROID_11 = 30;

// On Android, both use the haptics that follow the phone's own settings and need no permission.

/** A light tap, for an answer that is picked or removed. */
export function vibrateForChoice() {
  if (Platform.OS === "android") {
    void Haptics.performAndroidHapticsAsync(Haptics.AndroidHaptics.Context_Click);
  } else {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }
}

/** A firmer tap, for a button or a link. The shared components already call it. */
export function vibrateForButton() {
  if (Platform.OS === "android") {
    // Confirm only exists since Android 11.
    const { Confirm, Context_Click } = Haptics.AndroidHaptics;
    void Haptics.performAndroidHapticsAsync(Platform.Version >= ANDROID_11 ? Confirm : Context_Click);
  } else {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }
}
