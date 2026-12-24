import { useTranslation } from "react-i18next";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { Ornament } from "@/components/ornament";
import { Text } from "@/components/text";
import { FirstRead } from "@/features/episode/components/first-read";
import { FramedCard } from "@/features/episode/components/framed-card";
import { MEDALLION_EMBLEM_SIZE, Medallion } from "@/features/episode/components/medallion";
import { HeartIcon } from "@/features/progress/components/heart-icon";
import { formatTimeLeft } from "@/features/progress/format-time-left";
import type { HeldLives } from "@/features/progress/lives";
import { MAX_LIVES } from "@/features/progress/models/progress";
import { palette, spacing, withOpacity } from "@/theme";

type OutOfLivesProps = {
  // The Lives held now: some may come back while the page is open.
  lives: HeldLives;
  onLeave: () => void;
};

const MAX_TEXT_WIDTH = 300;

function Hearts({ count }: { count: number }) {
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
        <Medallion variant="danger">
          <HeartIcon variant="broken" size={MEDALLION_EMBLEM_SIZE} color={palette.cream50} strokeWidth={1.6} />
        </Medallion>
        <View style={{ alignItems: "center", gap: spacing.sm }}>
          <FirstRead isHeader>
            <Text variant="title" style={{ textAlign: "center", color: palette.cream50 }}>
              {t("episode.outOfLives.title")}
            </Text>
          </FirstRead>
          <Text
            variant="cardBody"
            style={{ maxWidth: MAX_TEXT_WIDTH, textAlign: "center", color: withOpacity(palette.cream50, 0.75) }}
          >
            {t("episode.outOfLives.explanation")}
          </Text>
        </View>
        <Hearts count={lives.count} />
        {lives.nextLifeIn !== null ? <NextLifeCard nextLifeIn={lives.nextLifeIn} /> : null}
      </ScrollView>
      <View style={{ paddingHorizontal: spacing.xl, paddingBottom: insets.bottom + spacing.sm }}>
        <Button variant="gold" label={t("episode.outOfLives.backToHome")} onPress={onLeave} />
      </View>
    </View>
  );
}
