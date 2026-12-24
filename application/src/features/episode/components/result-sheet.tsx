import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, View } from "react-native";
import Animated, { Easing, type EntryAnimationsValues, useReducedMotion, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { Icon, type IconName } from "@/components/icon";
import { Text } from "@/components/text";
import type { AnswerResult } from "@/features/episode/episode-run";
import { vibrateForResult } from "@/features/episode/vibrate-for-result";
import { useAnnouncement } from "@/hooks/use-announcement";
import { palette, radii, shadows, spacing } from "@/theme";

type ResultSheetProps = {
  result: AnswerResult;
  explanation: string;
  // Called with the height the sheet takes over the page, once laid out.
  onHeightChange: (height: number) => void;
  onContinue: () => void;
};

const BADGE_SIZE = 40;

const badges: Record<AnswerResult, { icon: IconName; iconColor: string; badgeColor: string; titleColor: string }> = {
  right: {
    icon: "check",
    iconColor: palette.cream50,
    badgeColor: palette.forest500,
    titleColor: palette.forest700,
  },
  wrong: {
    icon: "cross",
    iconColor: palette.white,
    badgeColor: palette.danger400,
    titleColor: palette.danger800,
  },
};

// Rises from below the page by the sheet's own height, whatever the length of the explanation.
function rise({ targetHeight }: EntryAnimationsValues) {
  "worklet";
  return {
    initialValues: { transform: [{ translateY: targetHeight }] },
    animations: {
      transform: [{ translateY: withTiming(0, { duration: 300, easing: Easing.bezier(0.32, 0.72, 0, 1) }) }],
    },
  };
}

// Laid over the bottom of the page once an answer is checked: how it turned out and why, with the button to go on.
// It takes at most half of the page, so that the marked options stay within reach: a longer explanation scrolls.
export function ResultSheet({ result, explanation, onHeightChange, onContinue }: ResultSheetProps) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const isMotionReduced = useReducedMotion();
  const { icon, iconColor, badgeColor, titleColor } = badges[result];

  const title = t(`episode.result.${result}`);
  // The line break makes screen readers pause between the two.
  const announcement = `${title}\n${explanation}`;
  useAnnouncement(announcement);

  // The sheet appears together with the colors of the options, once per answer.
  useEffect(() => vibrateForResult(result), [result]);

  return (
    <Animated.View
      entering={isMotionReduced ? undefined : rise}
      onLayout={({ nativeEvent }) => onHeightChange(nativeEvent.layout.height)}
      style={{
        position: "absolute",
        right: 0,
        bottom: 0,
        left: 0,
        maxHeight: "50%",
        gap: spacing.lg,
        paddingTop: spacing.lg,
        paddingHorizontal: spacing.lg,
        paddingBottom: insets.bottom + spacing.sm,
        borderTopLeftRadius: radii["3xl"],
        borderTopRightRadius: radii["3xl"],
        backgroundColor: palette.cream50,
        boxShadow: shadows.sheet,
      }}
    >
      <ScrollView alwaysBounceVertical={false} style={{ flexGrow: 0, flexShrink: 1 }}>
        <View accessible accessibilityLabel={announcement} accessibilityLiveRegion="polite" style={{ gap: spacing.sm }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
            <View
              style={{
                width: BADGE_SIZE,
                height: BADGE_SIZE,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: radii.full,
                backgroundColor: badgeColor,
              }}
            >
              <Icon name={icon} weight="bold" size={24} color={iconColor} />
            </View>
            <Text variant="quote" style={{ flex: 1, color: titleColor }}>
              {title}
            </Text>
          </View>
          <Text variant="cardBody" style={{ color: palette.ink }}>
            {explanation}
          </Text>
        </View>
      </ScrollView>
      <Button variant="gold" label={t("episode.continue")} onPress={onContinue} />
    </Animated.View>
  );
}
