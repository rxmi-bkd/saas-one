import { View, type ViewProps } from "react-native";

import { palette, radii, rings, shadows, spacing } from "@/theme";

// A cream card on a forest page, framed by a thin gold ring. The style prop is for its layout.
export function FramedCard({ style, ...props }: ViewProps) {
  return (
    <View
      {...props}
      style={[
        {
          padding: spacing.lg,
          borderRadius: radii["3xl"],
          backgroundColor: palette.cream50,
          ...rings.cream,
          boxShadow: shadows.card,
        },
        style,
      ]}
    />
  );
}
