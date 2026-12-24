import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { CrossButton } from "@/components/cross-button";
import { Text } from "@/components/text";
import { FramedCard } from "@/features/episode/components/framed-card";
import { ProgressBar } from "@/features/episode/components/progress-bar";
import { LivesCount } from "@/features/progress/components/lives-count";
import { palette, spacing } from "@/theme";

type EpisodeHeaderProps = {
  title: string;
  // The place of the current Step in the Episode, from 1.
  stepNumber: number;
  stepCount: number;
  // The Lives held now.
  lives: number;
  onQuit: () => void;
};

// The card always stays above the Step, so its text grows less than the rest: the Step must keep some room.
const MAX_FONT_SCALE = 1.5;

// The card at the top of an Episode: a cross to quit, its title, the progress through its Steps and the Lives.
export function EpisodeHeader({ title, stepNumber, stepCount, lives, onQuit }: EpisodeHeaderProps) {
  const { t } = useTranslation();

  return (
    <FramedCard style={{ gap: spacing.xs, paddingTop: spacing.sm }}>
      {/* The negative margin lines the cross up with the edge of the card, whatever its touch target. */}
      <View style={{ flexDirection: "row", alignItems: "center", marginLeft: -spacing.sm }}>
        <CrossButton label={t("episode.quit")} onPress={onQuit} />
        <Text
          variant="bannerTitle"
          accessibilityRole="header"
          maxFontSizeMultiplier={MAX_FONT_SCALE}
          style={{ flex: 1, color: palette.forest700 }}
        >
          {title}
        </Text>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
        <View
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel={t("episode.progress.label")}
          accessibilityValue={{ text: t("episode.progress.value", { number: stepNumber, total: stepCount }) }}
          style={{ flex: 1, flexDirection: "row", alignItems: "center", gap: spacing.sm }}
        >
          <ProgressBar progress={stepNumber / stepCount} />
          <Text variant="counter" maxFontSizeMultiplier={MAX_FONT_SCALE} style={{ color: palette.inkMuted }}>
            {`${stepNumber} / ${stepCount}`}
          </Text>
        </View>
        <LivesCount count={lives} size="sm" maxFontSizeMultiplier={MAX_FONT_SCALE} />
      </View>
    </FramedCard>
  );
}
