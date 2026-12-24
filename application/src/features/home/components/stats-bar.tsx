import { View } from "react-native";

import { FlameIcon } from "@/components/flame-icon";
import { Text } from "@/components/text";
import { LivesCount } from "@/features/progress/components/lives-count";
import { getHeldLives } from "@/features/progress/lives";
import type { Progress } from "@/features/progress/models/progress";
import { getStreakDays } from "@/features/progress/streak";
import { useStreakTexts } from "@/features/progress/use-streak-texts";
import { useNow } from "@/hooks/use-now";
import { palette, spacing } from "@/theme";

type StatsBarProps = {
  progress: Progress;
};

function StreakStat({ days }: { days: number }) {
  const { description } = useStreakTexts(days);

  return (
    <View
      accessible
      accessibilityLabel={description}
      style={{ flexDirection: "row", alignItems: "center", gap: spacing.xs }}
    >
      <FlameIcon size={24} color={palette.gold300} />
      <Text variant="bodyBold" style={{ color: palette.gold300 }}>
        {days}
      </Text>
    </View>
  );
}

// The top of Home, which stays still while the path scrolls.
export function StatsBar({ progress }: StatsBarProps) {
  const now = useNow();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.sm,
      }}
    >
      <StreakStat days={getStreakDays(progress.streak, now)} />
      <LivesCount count={getHeldLives(progress.lives, now).count} size="md" />
    </View>
  );
}
