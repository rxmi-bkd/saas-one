import { View } from "react-native";

import { Icon, type IconName } from "@/components/icon";
import { Text } from "@/components/text";
import { palette, radii, spacing } from "@/theme";

type UnavailableButtonProps = {
  label: string;
  icon: IconName;
};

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
      <Icon name={icon} size={20} color={palette.inkMuted} />
      <Text variant="bodyBold" style={{ flexShrink: 1, color: palette.inkMuted }}>
        {label}
      </Text>
    </View>
  );
}
