import { View } from "react-native";

import { gradients, palette, radii, withOpacity } from "@/theme";

type ProgressBarProps = {
  // From 0 to 1.
  progress: number;
};

// A gold bar filling a cream track. It is decorative: the count beside it carries the meaning.
export function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <View
      style={{
        flex: 1,
        height: 12,
        overflow: "hidden",
        borderRadius: radii.full,
        backgroundColor: palette.cream200,
      }}
    >
      <View
        style={{
          width: `${progress * 100}%`,
          height: "100%",
          borderRadius: radii.full,
          backgroundImage: gradients.gold,
          boxShadow: `inset 0 1px 0 ${withOpacity(palette.white, 0.55)}`,
        }}
      />
    </View>
  );
}
