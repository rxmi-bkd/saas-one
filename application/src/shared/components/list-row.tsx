import type { ReactNode } from "react";
import { Pressable, type PressableProps, type PressableStateCallbackType, StyleSheet, Text, View } from "react-native";

import { fontSizes, palette, spacing } from "@/shared/theme";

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

function pressableStyle({ pressed }: PressableStateCallbackType) {
  return [styles.row, pressed && styles.rowPressed];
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
      <View style={styles.text}>
        <Text style={styles.label}>{label}</Text>
        {detail !== undefined ? <Text style={styles.detail}>{detail}</Text> : null}
      </View>
      {trailing}
    </>
  );

  if (onPress === undefined) {
    return (
      <View accessible style={styles.row}>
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

const styles = StyleSheet.create({
  row: {
    minHeight: MIN_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    backgroundColor: palette.cream50,
  },
  rowPressed: {
    backgroundColor: palette.cream100,
  },
  text: {
    flex: 1,
  },
  label: {
    fontSize: fontSizes.lg,
    color: palette.ink,
  },
  detail: {
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
  },
});
