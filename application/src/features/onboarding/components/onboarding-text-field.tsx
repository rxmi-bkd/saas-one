import type { ReactNode } from "react";
import { StyleSheet, Text, TextInput, type TextInputProps, View } from "react-native";

import { fontSizes, fontWeights, palette, radii, spacing, withOpacity } from "@/shared/theme";

type OnboardingTextFieldProps = Omit<TextInputProps, "style" | "placeholderTextColor"> & {
  label: string;
  // Drawn before the text.
  leading?: ReactNode;
  // Drawn after the text, for an action such as showing a password.
  trailing?: ReactNode;
};

export function OnboardingTextField({ label, leading, trailing, ...inputProps }: OnboardingTextFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.box}>
        {leading}
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor={palette.inkMuted}
          style={styles.input}
          {...inputProps}
        />
        {trailing}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: spacing.xs,
  },
  label: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    color: withOpacity(palette.cream50, 0.85),
  },
  box: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radii["2xl"],
    backgroundColor: palette.cream50,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.md,
    fontSize: fontSizes.lg,
    color: palette.ink,
  },
});
