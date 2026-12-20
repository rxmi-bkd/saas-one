import { Pressable, type PressableProps, StyleSheet, Text } from "react-native";

import { fontSizes, fontWeights, gradients, palette, radii, spacing, withOpacity } from "@/shared/theme";

type ButtonProps = Omit<PressableProps, "children" | "style"> & {
  label: string;
  // "gold" is for the deep green pages, "forest" for the cream ones.
  variant: "gold" | "forest";
};

export function Button({ label, variant, disabled, ...props }: ButtonProps) {
  const variantStyles = variants[variant];
  const buttonStyle = [styles.button, variantStyles.button, disabled && variantStyles.buttonDisabled];
  const labelStyle = [styles.label, variantStyles.label, disabled && variantStyles.labelDisabled];

  return (
    <Pressable accessibilityRole="button" disabled={disabled} style={buttonStyle} {...props}>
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
  label: {
    fontSize: fontSizes.lg,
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
};
