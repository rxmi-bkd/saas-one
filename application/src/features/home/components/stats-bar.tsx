import { View } from "react-native";

import { LivesCount } from "@/features/progress/components/lives-count";
import { spacing } from "@/theme";

type StatsBarProps = {
  // The Lives held now.
  lives: number;
};

// The top of Home, which stays still while the path scrolls.
export function StatsBar({ lives }: StatsBarProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-end",
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.xl,
      }}
    >
      <LivesCount count={lives} size="md" />
    </View>
  );
}
