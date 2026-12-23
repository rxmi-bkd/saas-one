import type { ReactNode } from "react";
import { Pressable, type PressableProps, type PressableStateCallbackType, View, type ViewStyle } from "react-native";

import { Text } from "@/components/text";
import { palette, spacing } from "@/theme";

type ListRowProps = Pick<PressableProps, "accessibilityRole" | "accessibilityState"> & {
  label: string;
  // A smaller line under the label.
  detail?: string;
  // Drawn before the label.
  icon?: ReactNode;
  // Drawn at the end of the row.
  trailing?: ReactNode;
  // A row without it is plain text: no press feedback, and not announced as a button.
  onPress?: () => void;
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
export function ListRow({
  label,
  detail,
  icon,
  trailing,
  onPress,
  accessibilityRole = "button",
  ...props
}: ListRowProps) {
  const content = (
    <>
      {icon}
      <View style={{ flex: 1 }}>
        <Text variant="body" style={{ color: palette.ink }}>
          {label}
        </Text>
        {detail !== undefined ? (
          <Text variant="caption" style={{ color: palette.inkMuted }}>
            {detail}
          </Text>
        ) : null}
      </View>
      {trailing}
    </>
  );

  if (onPress === undefined) {
    return (
      <View accessible style={rowStyle}>
        {content}
      </View>
    );
  }

  return (
    <Pressable accessibilityRole={accessibilityRole} onPress={onPress} style={pressableStyle} {...props}>
      {content}
    </Pressable>
  );
}
