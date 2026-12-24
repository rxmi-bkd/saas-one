import { View, useWindowDimensions } from "react-native";

import { Text } from "@/components/text";
import type { OptionMark } from "@/features/episode/option-marks";
import { palette, radii } from "@/theme";

type PlaceBadgeProps = {
  /** The place of the event, or null for an empty badge. */
  place: number | null;
  mark: OptionMark;
};

const BADGE_SIZE = 28;
// The badge grows with the system text up to here, to leave the width of the row to the event.
const MAX_FONT_SCALE = 1.5;

const badgeColors: Record<OptionMark, { background: string; text: string }> = {
  none: { background: palette.gold200, text: palette.forest800 },
  picked: { background: palette.gold500, text: palette.white },
  right: { background: palette.forest500, text: palette.cream50 },
  wrong: { background: palette.danger400, text: palette.white },
};

// The place of an event in a chronology, on a disc.
export function PlaceBadge({ place, mark }: PlaceBadgeProps) {
  const { fontScale } = useWindowDimensions();
  const size = BADGE_SIZE * Math.min(Math.max(fontScale, 1), MAX_FONT_SCALE);
  const { background, text } = badgeColors[mark];

  return (
    <View
      style={{
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: radii.full,
        backgroundColor: background,
      }}
    >
      {place !== null && (
        <Text variant="counter" maxFontSizeMultiplier={MAX_FONT_SCALE} style={{ color: text }}>
          {place}
        </Text>
      )}
    </View>
  );
}
