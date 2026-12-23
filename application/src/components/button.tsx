import type { ReactNode } from "react";
import { Pressable, type PressableProps, type TextStyle, type ViewStyle } from "react-native";

import { Text } from "@/components/text";
import { type TextVariant, gradients, palette, radii, spacing, withOpacity } from "@/theme";

type ButtonProps = Omit<PressableProps, "children" | "style"> & {
  label: string;
  // "gold" is for the deep green pages, "forest" for the cream ones, "danger" for actions that stand apart, like signing out.
  variant: "gold" | "forest" | "danger";
  // Drawn before the label.
  icon?: ReactNode;
};

type ButtonVariant = {
  button: ViewStyle;
  buttonDisabled?: ViewStyle;
  labelVariant: TextVariant;
  label: TextStyle;
  labelDisabled?: TextStyle;
};

const variants: Record<ButtonProps["variant"], ButtonVariant> = {
  gold: {
    button: {
      borderRadius: radii["2xl"],
      backgroundImage: gradients.gold,
      outlineWidth: 4,
      outlineColor: withOpacity(palette.gold200, 0.7),
    },
    labelVariant: "bodyBold",
    label: { color: palette.forest800 },
    labelDisabled: { color: palette.inkMuted },
  },
  forest: {
    button: {
      borderRadius: radii.full,
      backgroundColor: palette.forest600,
      boxShadow: `0 10px 15px -3px ${withOpacity(palette.forest700, 0.25)}`,
    },
    buttonDisabled: {
      backgroundColor: withOpacity(palette.forest600, 0.4),
      boxShadow: "none",
    },
    labelVariant: "bodySemibold",
    label: { color: palette.cream50 },
  },
  danger: {
    button: {
      borderRadius: radii.full,
      backgroundColor: palette.danger700,
      boxShadow: `0 10px 15px -3px ${withOpacity(palette.danger700, 0.25)}`,
    },
    buttonDisabled: {
      backgroundColor: withOpacity(palette.danger700, 0.4),
      boxShadow: "none",
    },
    labelVariant: "bodySemibold",
    label: { color: palette.cream50 },
  },
};

const withIconStyle: ViewStyle = { flexDirection: "row", gap: spacing.xs, paddingHorizontal: spacing.lg };

export function Button({ label, variant, icon, disabled, ...props }: ButtonProps) {
  const variantStyles = variants[variant];
  const hasIcon = icon !== undefined;
  const buttonStyle = [
    { paddingVertical: spacing.lg, alignItems: "center", justifyContent: "center" } as const,
    hasIcon && withIconStyle,
    variantStyles.button,
    disabled && variantStyles.buttonDisabled,
  ];
  const labelStyle = [
    // Lets a long label wrap beside the icon instead of overflowing.
    hasIcon && { flexShrink: 1 },
    variantStyles.label,
    disabled && variantStyles.labelDisabled,
  ];

  return (
    <Pressable accessibilityRole="button" disabled={disabled} style={buttonStyle} {...props}>
      {icon}
      <Text variant={variantStyles.labelVariant} style={labelStyle}>
        {label}
      </Text>
    </Pressable>
  );
}
