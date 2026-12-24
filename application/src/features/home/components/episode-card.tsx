import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { ModalCard } from "@/components/modal-card";
import { Text } from "@/components/text";
import { UnavailableButton } from "@/features/home/components/unavailable-button";
import type { EpisodeState } from "@/features/prophet-stories/episode-states";
import type { Episode } from "@/features/prophet-stories/models/episode";
import { palette, spacing } from "@/theme";

type EpisodeCardProps = {
  visible: boolean;
  episode: Episode;
  state: EpisodeState;
  onClose: () => void;
};

function LockedNotice() {
  const { t } = useTranslation();

  return (
    <View style={{ gap: spacing.lg }}>
      <Text variant="cardNote" style={{ textAlign: "center", color: palette.inkMuted }}>
        {t("home.episodeCard.locked.explanation")}
      </Text>
      <UnavailableButton icon="padlock" label={t("home.episodeCard.locked.action")} />
    </View>
  );
}

// What an Episode pressed on Home is about, and how to unlock it when it is locked.
export function EpisodeCard({ visible, episode, state, onClose }: EpisodeCardProps) {
  const { t } = useTranslation();

  return (
    <ModalCard visible={visible} closeLabel={t("home.episodeCard.close")} onClose={onClose}>
      <View style={{ gap: spacing.lg }}>
        <View style={{ gap: spacing.sm }}>
          {/* The padding keeps the title clear of the cross. */}
          <Text
            variant="cardTitle"
            accessibilityRole="header"
            style={{ paddingHorizontal: spacing.xl, textAlign: "center", color: palette.forest700 }}
          >
            {episode.title}
          </Text>
          <Text variant="cardBody" style={{ textAlign: "center", color: palette.ink }}>
            {episode.hook}
          </Text>
        </View>
        {state === "locked" ? <LockedNotice /> : null}
      </View>
    </ModalCard>
  );
}
