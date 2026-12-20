import {
  TextInput as NativeTextInput,
  type TextInputProps as NativeTextInputProps,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { fontSizes, fontWeights, palette, radii, spacing, withOpacity } from "@/shared/theme";

export type TextInputProps = NativeTextInputProps & {
  label: string;
  error?: string;
  // "dark" is for the deep green pages, "light" for the cream ones.
  surface: "dark" | "light";
};

export function TextInput({ label, error, surface, style, ...props }: TextInputProps) {
  const surfaceStyles = surfaces[surface];
  const labelStyle = [styles.label, surfaceStyles.label];
  const inputStyle = [styles.input, surfaceStyles.input, error ? styles.inputError : null, style];
  const errorStyle = [styles.error, surfaceStyles.error];

  return (
    <View style={styles.field}>
      <Text style={labelStyle}>{label}</Text>
      <NativeTextInput
        placeholderTextColor={palette.inkMuted}
        selectionColor={palette.gold500}
        accessibilityLabel={label}
        {...props}
        style={inputStyle}
      />
      {error ? <Text style={errorStyle}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: spacing["2xs"],
  },
  label: {
    paddingLeft: spacing.xs,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
  },
  input: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii["2xl"],
    borderWidth: 2,
    fontSize: fontSizes.lg,
    color: palette.ink,
  },
  inputError: {
    borderColor: palette.danger400,
  },
  error: {
    fontSize: fontSizes.sm,
  },
});

const surfaces = {
  dark: StyleSheet.create({
    label: { color: withOpacity(palette.cream50, 0.85) },
    input: { borderColor: "transparent", backgroundColor: palette.cream100 },
    error: { color: palette.danger300 },
  }),
  light: StyleSheet.create({
    label: { color: palette.ink },
    input: { borderColor: palette.cream200, backgroundColor: palette.white },
    error: { color: palette.danger600 },
  }),
};
