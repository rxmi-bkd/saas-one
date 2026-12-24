import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { FlameIcon } from "@/components/flame-icon";
import { HeartIcon } from "@/components/heart-icon";
import { Icon } from "@/components/icon";
import { EpisodeEnd } from "@/features/episode/components/episode-end";
import { NextLifeCard } from "@/features/episode/components/next-life-card";
import { StatTile } from "@/features/episode/components/stat-tile";
import { TrophyMedallion } from "@/features/episode/components/trophy-medallion";
import type { EpisodeRun } from "@/features/episode/episode-run";
import type { HeldLives } from "@/features/progress/lives";
import { MAX_LIVES } from "@/features/progress/models/progress";
import { useStreakTexts } from "@/features/progress/use-streak-texts";
import { useProphetStoriesWithProgress } from "@/features/prophet-stories/use-prophet-stories-with-progress";
import { palette, radii, spacing } from "@/theme";

type EpisodeCompleteProps = {
  run: EpisodeRun;
  // The Lives held now: some may come back while the page is open.
  lives: HeldLives;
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
          <Icon name="check" weight="bold" size={16} color={palette.cream50} />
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

function LivesLeftTile({ count }: { count: number }) {
  const { t } = useTranslation();

  return (
    <StatTile
      icon={<HeartIcon variant="filled" size={28} color={palette.danger400} />}
      value={`${count}`}
      label={t("episode.complete.livesLeft")}
      description={t("lives.held", { held: count, max: MAX_LIVES })}
    />
  );
}

// The end of a finished Episode: how well it went, the Streak and the Lives left, with the time before the next one when
// there are none. Then back to Home.
export function EpisodeComplete({ run, lives, onContinue }: EpisodeCompleteProps) {
  const { t } = useTranslation();

  return (
    <EpisodeEnd
      medallion={<TrophyMedallion />}
      title={t("episode.complete.title")}
      text={run.episode.title}
      actionLabel={t("episode.continue")}
      onAction={onContinue}
    >
      <View style={{ alignSelf: "stretch", flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
        <RightAnswersTile {...run} />
        <StreakTile />
        <LivesLeftTile count={lives.count} />
      </View>
      {lives.count === 0 && lives.nextLifeIn !== null ? <NextLifeCard nextLifeIn={lives.nextLifeIn} /> : null}
    </EpisodeEnd>
  );
}
