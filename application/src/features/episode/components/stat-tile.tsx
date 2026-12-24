import type { ReactNode } from "react";
import { useWindowDimensions } from "react-native";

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

// The width that holds the longest word of a label, "restantes", at the standard text size. Three tiles with small gaps
// still fit in a row on a phone 320 wide.
const MIN_WIDTH = 84;

// One result of a finished Episode. Tiles share the width of their row, which must wrap: the width they need grows with
// the system text, so that they go below each other rather than cut a word.
export function StatTile({ icon, value, label, description }: StatTileProps) {
  const { fontScale } = useWindowDimensions();

  return (
    <FramedCard
      accessible
      accessibilityLabel={description}
      style={{
        flexGrow: 1,
        flexBasis: MIN_WIDTH * fontScale,
        maxWidth: "100%",
        alignItems: "center",
        gap: spacing["2xs"],
        paddingVertical: spacing.md,
        paddingHorizontal: spacing["2xs"],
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
