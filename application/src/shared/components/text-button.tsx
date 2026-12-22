import { Pressable, type PressableProps, StyleSheet, Text } from "react-native";

import { fontSizes, fontWeights, palette, spacing } from "@/shared/theme";

type TextButtonProps = Omit<PressableProps, "children" | "style"> & {
  label: string;
  variant: "forest" | "danger";
};

const MIN_HEIGHT = 44;

// A button drawn as plain text, for an action that stands behind the main one.
export function TextButton({ label, variant, ...props }: TextButtonProps) {
  const labelStyle = [styles.label, variantStyles[variant]];

  return (
    <Pressable accessibilityRole="button" style={styles.button} {...props}>
      <Text style={labelStyle}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: MIN_HEIGHT,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md,
  },
  label: {
    textAlign: "center",
  },
});

const variantStyles = StyleSheet.create({
  forest: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.semibold,
    color: palette.forest600,
  },
  danger: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.medium,
    color: palette.danger700,
  },
});
