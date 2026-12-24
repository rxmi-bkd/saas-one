import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

import type { AnswerResult } from "@/features/episode/episode-run";

const ANDROID_11 = 30;

const androidHaptics: Record<AnswerResult, Haptics.AndroidHaptics> = {
  right: Haptics.AndroidHaptics.Confirm,
  wrong: Haptics.AndroidHaptics.Reject,
};

const notifications: Record<AnswerResult, Haptics.NotificationFeedbackType> = {
  right: Haptics.NotificationFeedbackType.Success,
  wrong: Haptics.NotificationFeedbackType.Error,
};

/** A light vibration that tells a right answer from a wrong one. */
export function vibrateForResult(result: AnswerResult) {
  // The haptics of Android follow the phone's own settings, but these two only exist since Android 11.
  if (Platform.OS === "android" && Platform.Version >= ANDROID_11) {
    void Haptics.performAndroidHapticsAsync(androidHaptics[result]);
  } else {
    void Haptics.notificationAsync(notifications[result]);
  }
}
