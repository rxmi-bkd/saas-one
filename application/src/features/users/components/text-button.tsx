import { Pressable, type PressableProps } from "react-native";

import { Text } from "@/components/text";
import { type TextVariant, palette, spacing } from "@/theme";

type TextButtonProps = Omit<PressableProps, "children" | "style"> & {
  label: string;
  variant: "forest" | "danger";
};

const MIN_HEIGHT = 44;

const labels: Record<TextButtonProps["variant"], { variant: TextVariant; color: string }> = {
  forest: { variant: "bodySemibold", color: palette.forest600 },
  danger: { variant: "calloutMedium", color: palette.danger700 },
};

// A button drawn as plain text, for an action that stands behind the main one.
export function TextButton({ label, variant, ...props }: TextButtonProps) {
  const { variant: labelVariant, color } = labels[variant];

  return (
    <Pressable
      accessibilityRole="button"
      style={{
        minHeight: MIN_HEIGHT,
        alignSelf: "center",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: spacing.md,
      }}
      {...props}
    >
      <Text variant={labelVariant} style={{ textAlign: "center", color }}>
        {label}
      </Text>
    </Pressable>
  );
}
