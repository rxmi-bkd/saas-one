import type { ReactNode } from "react";
import { Trans, useTranslation } from "react-i18next";
import { View } from "react-native";

import { Button } from "@/components/button";
import { HeartIcon } from "@/components/heart-icon";
import { Icon } from "@/components/icon";
import { ModalCard } from "@/components/modal-card";
import { Text } from "@/components/text";
import { UNAVAILABLE_COLOR, UnavailableButton } from "@/features/home/components/unavailable-button";
import { formatTimeLeft } from "@/features/progress/format-time-left";
import type { HeldLives } from "@/features/progress/lives";
import type { EpisodeState } from "@/features/prophet-stories/episode-states";
import type { Episode } from "@/features/prophet-stories/models/episode";
import { palette, spacing } from "@/theme";

type EpisodeCardProps = {
  visible: boolean;
  episode: Episode;
  state: EpisodeState;
  // The Lives held now.
  lives: HeldLives;
  // Goes through the Episode, for the first time or again.
  onStart: () => void;
  onClose: () => void;
};

type UnavailableNoticeProps = {
  // Why the User cannot go through the Episode.
  children: ReactNode;
  label: string;
  // Drawn before the label, in the color UNAVAILABLE_COLOR.
  icon: ReactNode;
};

function UnavailableNotice({ children, label, icon }: UnavailableNoticeProps) {
  return (
    <View style={{ gap: spacing.lg }}>
      <Text variant="cardNote" style={{ textAlign: "center", color: palette.inkMuted }}>
        {children}
      </Text>
      <UnavailableButton icon={icon} label={label} />
    </View>
  );
}

function LockedNotice() {
  const { t } = useTranslation();

  return (
    <UnavailableNotice
      icon={<Icon name="padlock" size={20} color={UNAVAILABLE_COLOR} />}
      label={t("home.episodeCard.locked.action")}
    >
      {t("home.episodeCard.locked.explanation")}
    </UnavailableNotice>
  );
}

function OutOfLivesNotice({ nextLifeIn }: { nextLifeIn: number }) {
  const { t } = useTranslation();
  const timeLeft = formatTimeLeft(t, nextLifeIn);

  return (
    <UnavailableNotice
      icon={<HeartIcon variant="outline" size={20} color={UNAVAILABLE_COLOR} />}
      label={t("home.episodeCard.outOfLives.action")}
    >
      <Trans
        t={t}
        i18nKey="home.episodeCard.outOfLives.explanation"
        values={{ timeLeft }}
        components={{ time: <Text variant="emphasis" /> }}
      />
    </UnavailableNotice>
  );
}

// What an Episode pressed on Home is about, with a button to go through it, or why the User cannot: it is locked, or
// they have no Life left. The button comes back by itself with the next Life.
export function EpisodeCard({ visible, episode, state, lives, onStart, onClose }: EpisodeCardProps) {
  const { t } = useTranslation();

  function renderAction() {
    if (state === "locked") return <LockedNotice />;
    if (lives.count === 0 && lives.nextLifeIn !== null) return <OutOfLivesNotice nextLifeIn={lives.nextLifeIn} />;
    return (
      <Button
        variant="gold"
        label={t(state === "done" ? "home.episodeCard.review" : "home.episodeCard.start")}
        onPress={onStart}
      />
    );
  }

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
        {renderAction()}
      </View>
    </ModalCard>
  );
}
