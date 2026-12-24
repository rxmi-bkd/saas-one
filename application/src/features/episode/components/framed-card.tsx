import { View, type ViewProps } from "react-native";

import { palette, radii, shadows, spacing, withOpacity } from "@/theme";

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
          outlineWidth: 2,
          outlineOffset: 3,
          outlineColor: withOpacity(palette.gold300, 0.7),
          boxShadow: shadows.card,
        },
        style,
      ]}
    />
  );
}
