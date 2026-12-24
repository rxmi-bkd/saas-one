import type { ReactNode } from "react";
import { Pressable, type PressableProps, type PressableStateCallbackType, type ViewStyle } from "react-native";

import { Text } from "@/components/text";
import { palette, spacing } from "@/theme";
import { vibrateForButton } from "@/utils/vibrate";

type ListRowProps = Pick<PressableProps, "accessibilityRole" | "accessibilityState"> & {
  label: string;
  // Drawn before the label.
  icon?: ReactNode;
  // Drawn at the end of the row.
  trailing?: ReactNode;
  onPress: () => void;
};

const MIN_HEIGHT = 60;

const rowStyle: ViewStyle = {
  minHeight: MIN_HEIGHT,
  flexDirection: "row",
  alignItems: "center",
  gap: spacing.md,
  paddingHorizontal: spacing.lg,
  paddingVertical: spacing.xs,
  backgroundColor: palette.cream50,
};

function pressableStyle({ pressed }: PressableStateCallbackType) {
  return [rowStyle, pressed && { backgroundColor: palette.cream100 }];
}

// A row of a ListCard.
export function ListRow({ label, icon, trailing, onPress, accessibilityRole = "button", ...props }: ListRowProps) {
  function press() {
    vibrateForButton();
    onPress();
  }

  return (
    <Pressable accessibilityRole={accessibilityRole} onPress={press} style={pressableStyle} {...props}>
      {icon}
      <Text variant="body" style={{ flex: 1, color: palette.ink }}>
        {label}
      </Text>
      {trailing}
    </Pressable>
  );
}
