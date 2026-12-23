import type { ReactNode } from "react";
import { View } from "react-native";

import { palette, radii, spacing, withOpacity } from "@/theme";

type CardProps = {
  children: ReactNode;
};

export function Card({ children }: CardProps) {
  return (
    <View
      style={{
        padding: spacing.lg,
        borderRadius: radii["3xl"],
        borderWidth: 4,
        borderColor: withOpacity(palette.gold300, 0.7),
        backgroundColor: palette.cream50,
      }}
    >
      {children}
    </View>
  );
}
