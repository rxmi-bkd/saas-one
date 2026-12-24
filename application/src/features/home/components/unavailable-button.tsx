import type { ReactNode } from "react";
import { View } from "react-native";

import { Text } from "@/components/text";
import { palette, radii, spacing } from "@/theme";

type UnavailableButtonProps = {
  label: string;
  // Drawn before the label, in the color UNAVAILABLE_COLOR.
  icon: ReactNode;
};

export const UNAVAILABLE_COLOR = palette.inkMuted;

// Stands in for the action of a card when the User cannot take it. It does nothing: the text above it says why.
export function UnavailableButton({ label, icon }: UnavailableButtonProps) {
  return (
    <View
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: true }}
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.xs,
        padding: spacing.lg,
        borderRadius: radii["2xl"],
        backgroundColor: palette.cream200,
      }}
    >
      {icon}
      <Text variant="bodyBold" style={{ flexShrink: 1, color: UNAVAILABLE_COLOR }}>
        {label}
      </Text>
    </View>
  );
}
