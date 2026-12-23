import {
  TextInput as NativeTextInput,
  type TextInputProps as NativeTextInputProps,
  type TextStyle,
  View,
} from "react-native";

import { Text } from "@/components/text";
import { palette, radii, spacing, textStyles, withOpacity } from "@/theme";

export type TextInputProps = NativeTextInputProps & {
  label: string;
  error?: string;
  // "dark" is for the deep green pages, "light" for the cream ones.
  surface: "dark" | "light";
};

const surfaces: Record<TextInputProps["surface"], { label: TextStyle; input: TextStyle; error: TextStyle }> = {
  dark: {
    label: { color: withOpacity(palette.cream50, 0.85) },
    input: { borderColor: "transparent", backgroundColor: palette.cream100 },
    error: { color: palette.danger300 },
  },
  light: {
    label: { color: palette.ink },
    input: { borderColor: palette.cream200, backgroundColor: palette.white },
    error: { color: palette.danger600 },
  },
};

export function TextInput({ label, error, surface, style, ...props }: TextInputProps) {
  const surfaceStyles = surfaces[surface];
  const inputStyle = [
    textStyles.body,
    {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: radii["2xl"],
      borderWidth: 2,
      color: palette.ink,
    },
    surfaceStyles.input,
    error ? { borderColor: palette.danger400 } : null,
    style,
  ];

  return (
    <View style={{ gap: spacing["2xs"] }}>
      <Text variant="captionMedium" style={[{ paddingLeft: spacing.xs }, surfaceStyles.label]}>
        {label}
      </Text>
      <NativeTextInput selectionColor={palette.gold500} accessibilityLabel={label} {...props} style={inputStyle} />
      {error ? (
        <Text variant="caption" accessibilityRole="alert" style={surfaceStyles.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}
