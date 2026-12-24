import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { HeartIcon } from "@/components/heart-icon";
import { Text } from "@/components/text";
import { EpisodeEnd } from "@/features/episode/components/episode-end";
import { FramedCard } from "@/features/episode/components/framed-card";
import { MEDALLION_EMBLEM_SIZE, Medallion } from "@/features/episode/components/medallion";
import { formatTimeLeft } from "@/features/progress/format-time-left";
import type { HeldLives } from "@/features/progress/lives";
import { MAX_LIVES } from "@/features/progress/models/progress";
import { palette, spacing, withOpacity } from "@/theme";

type OutOfLivesProps = {
  // The Lives held now: some may come back while the page is open.
  lives: HeldLives;
  onLeave: () => void;
};

// Every Life the User can hold, the ones they hold now filled in.
function LivesRow({ count }: { count: number }) {
  const { t } = useTranslation();

  return (
    <View
      accessible
      accessibilityLabel={t("lives.held", { held: count, max: MAX_LIVES })}
      style={{ flexDirection: "row", gap: spacing.xs }}
    >
      {Array.from({ length: MAX_LIVES }, (_, index) => (
        <HeartIcon
          key={index}
          variant={index < count ? "filled" : "outline"}
          size={32}
          color={index < count ? palette.danger400 : withOpacity(palette.danger400, 0.6)}
          strokeWidth={1.8}
        />
      ))}
    </View>
  );
}

function NextLifeCard({ nextLifeIn }: { nextLifeIn: number }) {
  const { t } = useTranslation();

  return (
    <FramedCard accessible style={{ alignSelf: "stretch", alignItems: "center", paddingVertical: spacing.md }}>
      <Text variant="cardNote" style={{ textAlign: "center", color: palette.inkMuted }}>
        {t("episode.outOfLives.nextLife")}
      </Text>
      <Text variant="bodyBold" style={{ textAlign: "center", color: palette.forest800 }}>
        {formatTimeLeft(t, nextLifeIn)}
      </Text>
    </FramedCard>
  );
}

// The end of an Episode when a wrong answer took the last Life: what it means and when the next Life comes back.
export function OutOfLives({ lives, onLeave }: OutOfLivesProps) {
  const { t } = useTranslation();

  return (
    <EpisodeEnd
      medallion={
        <Medallion variant="danger">
          <HeartIcon variant="broken" size={MEDALLION_EMBLEM_SIZE} color={palette.cream50} strokeWidth={1.6} />
        </Medallion>
      }
      title={t("episode.outOfLives.title")}
      text={t("episode.outOfLives.explanation")}
      actionLabel={t("episode.outOfLives.backToHome")}
      onAction={onLeave}
    >
      <LivesRow count={lives.count} />
      {lives.nextLifeIn !== null ? <NextLifeCard nextLifeIn={lives.nextLifeIn} /> : null}
    </EpisodeEnd>
  );
}
