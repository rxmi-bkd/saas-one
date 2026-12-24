import type { ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  type PressableStateCallbackType,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { Text } from "@/components/text";
import {
  type TextVariant,
  gradients,
  palette,
  pressedOpacity,
  radii,
  raisedShadow,
  spacing,
  withOpacity,
} from "@/theme";
import { vibrateForButton } from "@/utils/vibrate";

type ButtonProps = {
  label: string;
  // "gold" is for the deep green pages, "forest" for the cream ones, "danger" for actions that stand apart, like signing out.
  variant: "gold" | "forest" | "danger";
  // Drawn before the label.
  icon?: ReactNode;
  // The action cannot be taken yet, for example because the form is invalid.
  disabled?: boolean;
  // The request behind the button is running: a spinner replaces the label, and presses are blocked.
  loading?: boolean;
  onPress: () => void;
};

type ButtonVariant = {
  button: ViewStyle;
  buttonDisabled?: ViewStyle;
  labelVariant: TextVariant;
  // Also the color of the spinner.
  labelColor: string;
  labelColorDisabled?: string;
  // Darkens while pressed instead of fading, so that the page never shows through.
  staysOpaque?: boolean;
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
    labelColor: palette.forest800,
    labelColorDisabled: palette.inkMuted,
    staysOpaque: true,
  },
  forest: {
    button: {
      borderRadius: radii.full,
      backgroundColor: palette.forest600,
      boxShadow: raisedShadow(palette.forest700, 0.25),
    },
    buttonDisabled: {
      backgroundColor: withOpacity(palette.forest600, 0.4),
      boxShadow: "none",
    },
    labelVariant: "bodySemibold",
    labelColor: palette.cream50,
  },
  danger: {
    button: {
      borderRadius: radii.full,
      backgroundColor: palette.danger700,
      boxShadow: raisedShadow(palette.danger700, 0.25),
    },
    buttonDisabled: {
      backgroundColor: withOpacity(palette.danger700, 0.4),
      boxShadow: "none",
    },
    labelVariant: "bodySemibold",
    labelColor: palette.cream50,
  },
};

// It takes no other Pressable props, so that a caller cannot undo the blocked state.
export function Button({ label, variant, icon, disabled = false, loading = false, onPress }: ButtonProps) {
  const variantStyles = variants[variant];
  const hasIcon = icon !== undefined;
  const blocked = disabled || loading;
  // A loading button keeps its full colors, so that its spinner stays readable.
  const looksDisabled = disabled && !loading;
  const labelColor = (looksDisabled && variantStyles.labelColorDisabled) || variantStyles.labelColor;

  const buttonStyle = ({ pressed }: PressableStateCallbackType) => [
    { paddingVertical: spacing.lg, alignItems: "center", justifyContent: "center" } as const,
    variantStyles.button,
    looksDisabled && variantStyles.buttonDisabled,
    pressed && !blocked && !variantStyles.staysOpaque && { opacity: pressedOpacity },
  ];
  // While loading, the content is hidden but still laid out, so the button keeps its size.
  const contentStyle = [
    { alignItems: "center", justifyContent: "center", opacity: loading ? 0 : 1 } as const,
    hasIcon && ({ flexDirection: "row", gap: spacing.xs, paddingHorizontal: spacing.lg } as const),
  ];

  function press() {
    vibrateForButton();
    onPress();
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ busy: loading }}
      disabled={blocked}
      onPress={press}
      style={buttonStyle}
    >
      {({ pressed }) => (
        <>
          {pressed && !blocked && variantStyles.staysOpaque ? (
            <View
              style={[
                StyleSheet.absoluteFill,
                { borderRadius: variantStyles.button.borderRadius, backgroundColor: withOpacity(palette.black, 0.2) },
              ]}
            />
          ) : null}
          <View style={contentStyle}>
            {icon}
            {/* flexShrink lets a long label wrap beside the icon instead of overflowing. */}
            <Text variant={variantStyles.labelVariant} style={[hasIcon && { flexShrink: 1 }, { color: labelColor }]}>
              {label}
            </Text>
          </View>
          {loading ? <ActivityIndicator color={variantStyles.labelColor} style={StyleSheet.absoluteFill} /> : null}
        </>
      )}
    </Pressable>
  );
}
