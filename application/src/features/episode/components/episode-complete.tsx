import { useTranslation } from "react-i18next";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { FlameIcon } from "@/components/flame-icon";
import { Icon } from "@/components/icon";
import { Ornament } from "@/components/ornament";
import { Text } from "@/components/text";
import { FirstRead } from "@/features/episode/components/first-read";
import { StatTile } from "@/features/episode/components/stat-tile";
import { TrophyMedallion } from "@/features/episode/components/trophy-medallion";
import type { EpisodeRun } from "@/features/episode/episode-run";
import { useStreakTexts } from "@/features/progress/use-streak-texts";
import { useProphetStoriesWithProgress } from "@/features/prophet-stories/use-prophet-stories-with-progress";
import { palette, radii, spacing, withOpacity } from "@/theme";

type EpisodeCompleteProps = {
  run: EpisodeRun;
  onContinue: () => void;
};

function RightAnswersTile({ rightAnswerCount, interactionCount }: EpisodeRun) {
  const { t } = useTranslation();

  return (
    <StatTile
      icon={
        <View
          style={{
            width: 28,
            height: 28,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: radii.full,
            backgroundColor: palette.forest500,
          }}
        >
          <Icon name="check" size={16} color={palette.cream50} />
        </View>
      }
      value={`${rightAnswerCount} / ${interactionCount}`}
      label={t("episode.complete.rightAnswers")}
      description={t("episode.complete.rightAnswersCount", { right: rightAnswerCount, total: interactionCount })}
    />
  );
}

// The Streak with this Episode counted. It is read as stored, whatever the time: it says where the User stood when they
// finished, even if the page stays open for days.
function StreakTile() {
  const { data } = useProphetStoriesWithProgress();
  const { days, label, description } = useStreakTexts(data?.progress.streak?.days ?? 0);

  return (
    <StatTile
      icon={<FlameIcon size={28} color={palette.gold500} />}
      value={days}
      label={label}
      description={description}
    />
  );
}

// The end of an Episode: how well it went and the Streak, then back to Home.
export function EpisodeComplete({ run, onContinue }: EpisodeCompleteProps) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, overflow: "hidden", paddingTop: insets.top }}>
      <Ornament
        size={256}
        color={palette.gold300}
        opacity={0.15}
        style={{ position: "absolute", top: -64, left: -80 }}
      />
      <Ornament
        size={288}
        color={palette.gold300}
        opacity={0.15}
        style={{ position: "absolute", right: -96, bottom: 160 }}
      />
      <ScrollView
        alwaysBounceVertical={false}
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: "center",
          justifyContent: "center",
          gap: spacing["2xl"],
          padding: spacing.xl,
        }}
      >
        <TrophyMedallion />
        <View style={{ gap: spacing.xs }}>
          <FirstRead isHeader>
            <Text variant="title" style={{ textAlign: "center", color: palette.cream50 }}>
              {t("episode.complete.title")}
            </Text>
          </FirstRead>
          <Text variant="cardBody" style={{ textAlign: "center", color: withOpacity(palette.cream50, 0.75) }}>
            {run.episode.title}
          </Text>
        </View>
        <View style={{ alignSelf: "stretch", flexDirection: "row", gap: spacing.md }}>
          <RightAnswersTile {...run} />
          <StreakTile />
        </View>
      </ScrollView>
      <View style={{ paddingHorizontal: spacing.xl, paddingBottom: insets.bottom + spacing.sm }}>
        <Button variant="gold" label={t("episode.continue")} onPress={onContinue} />
      </View>
    </View>
  );
}
