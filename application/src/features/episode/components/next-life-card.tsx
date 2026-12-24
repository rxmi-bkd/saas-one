import { useTranslation } from "react-i18next";

import { Text } from "@/components/text";
import { FramedCard } from "@/features/episode/components/framed-card";
import { formatTimeLeft } from "@/features/progress/format-time-left";
import { palette, spacing } from "@/theme";

type NextLifeCardProps = {
  // The milliseconds left before the next Life comes back.
  nextLifeIn: number;
};

// The time left before the next Life, on the pages an Episode ends on.
export function NextLifeCard({ nextLifeIn }: NextLifeCardProps) {
  const { t } = useTranslation();

  return (
    <FramedCard accessible style={{ alignSelf: "stretch", alignItems: "center", paddingVertical: spacing.md }}>
      <Text variant="cardNote" style={{ textAlign: "center", color: palette.inkMuted }}>
        {t("lives.next")}
      </Text>
      <Text variant="bodyBold" style={{ textAlign: "center", color: palette.forest800 }}>
        {formatTimeLeft(t, nextLifeIn)}
      </Text>
    </FramedCard>
  );
}
