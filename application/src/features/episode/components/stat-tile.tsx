import type { ReactNode } from "react";

import { Text } from "@/components/text";
import { FramedCard } from "@/features/episode/components/framed-card";
import { palette, radii, spacing } from "@/theme";

type StatTileProps = {
  icon: ReactNode;
  value: string;
  label: string;
  // What a screen reader says for the whole tile.
  description: string;
};

// One result of a finished Episode. Tiles share the width of their row.
export function StatTile({ icon, value, label, description }: StatTileProps) {
  return (
    <FramedCard
      accessible
      accessibilityLabel={description}
      style={{
        flex: 1,
        alignItems: "center",
        gap: spacing["2xs"],
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.xs,
        borderRadius: radii["2xl"],
      }}
    >
      {icon}
      <Text variant="bodyBold" style={{ textAlign: "center", color: palette.forest800 }}>
        {value}
      </Text>
      <Text variant="caption" style={{ textAlign: "center", color: palette.inkMuted }}>
        {label}
      </Text>
    </FramedCard>
  );
}
