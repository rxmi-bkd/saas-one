import type { ReactNode } from "react";
import { Pressable, type PressableProps, StyleSheet, Text } from "react-native";

import { fontSizes, fontWeights, gradients, palette, radii, spacing, withOpacity } from "@/shared/theme";

type ButtonProps = Omit<PressableProps, "children" | "style"> & {
  label: string;
  // "gold" is for the deep green pages, "forest" for the cream ones, "danger" for actions that stand apart, like signing out.
  variant: "gold" | "forest" | "danger";
  // Drawn before the label.
  icon?: ReactNode;
};

export function Button({ label, variant, icon, disabled, ...props }: ButtonProps) {
  const variantStyles = variants[variant];
  const hasIcon = icon !== undefined;
  const buttonStyle = [
    styles.button,
    hasIcon && styles.buttonWithIcon,
    variantStyles.button,
    disabled && variantStyles.buttonDisabled,
  ];
  const labelStyle = [
    styles.label,
    hasIcon && styles.labelWithIcon,
    variantStyles.label,
    disabled && variantStyles.labelDisabled,
  ];

  return (
    <Pressable accessibilityRole="button" disabled={disabled} style={buttonStyle} {...props}>
      {icon}
      <Text style={labelStyle}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonWithIcon: {
    flexDirection: "row",
    gap: spacing.xs,
    paddingHorizontal: spacing.lg,
  },
  label: {
    fontSize: fontSizes.lg,
  },
  // Lets a long label wrap beside the icon instead of overflowing.
  labelWithIcon: {
    flexShrink: 1,
  },
});

const variants = {
  gold: StyleSheet.create({
    button: {
      borderRadius: radii["2xl"],
      backgroundImage: gradients.gold,
      outlineWidth: 4,
      outlineColor: withOpacity(palette.gold200, 0.7),
    },
    buttonDisabled: {},
    label: {
      fontWeight: fontWeights.bold,
      color: palette.forest800,
    },
    labelDisabled: {
      color: palette.inkMuted,
    },
  }),
  forest: StyleSheet.create({
    button: {
      borderRadius: radii.full,
      backgroundColor: palette.forest600,
      boxShadow: `0 10px 15px -3px ${withOpacity(palette.forest700, 0.25)}`,
    },
    buttonDisabled: {
      backgroundColor: withOpacity(palette.forest600, 0.4),
      boxShadow: "none",
    },
    label: {
      fontWeight: fontWeights.semibold,
      color: palette.cream50,
    },
    labelDisabled: {},
  }),
  danger: StyleSheet.create({
    button: {
      borderRadius: radii.full,
      backgroundColor: palette.danger700,
      boxShadow: `0 10px 15px -3px ${withOpacity(palette.danger700, 0.25)}`,
    },
    buttonDisabled: {
      backgroundColor: withOpacity(palette.danger700, 0.4),
      boxShadow: "none",
    },
    label: {
      fontWeight: fontWeights.semibold,
      color: palette.cream50,
    },
    labelDisabled: {},
  }),
};
