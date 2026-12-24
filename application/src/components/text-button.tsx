import { Pressable, type PressableStateCallbackType, type ViewStyle } from "react-native";

import { Text } from "@/components/text";
import { type TextVariant, palette, pressedOpacity, spacing } from "@/theme";
import { vibrateForButton } from "@/utils/vibrate";

type TextButtonProps = {
  label: string;
  // "gold" is for the deep green pages, "forest" for the cream ones, "danger" for actions that destroy something.
  variant: "gold" | "forest" | "danger";
  disabled?: boolean;
  onPress: () => void;
};

// The smallest touch target Android asks for. iOS asks for 44.
const MIN_TOUCH_TARGET = 48;

const labels: Record<TextButtonProps["variant"], { variant: TextVariant; color: string }> = {
  gold: { variant: "calloutSemibold", color: palette.gold300 },
  forest: { variant: "bodySemibold", color: palette.forest600 },
  danger: { variant: "calloutMedium", color: palette.danger700 },
};

// A button drawn as plain text, for an action that stands behind the main one.
export function TextButton({ label, variant, disabled = false, onPress }: TextButtonProps) {
  const { variant: labelVariant, color } = labels[variant];

  const buttonStyle = ({ pressed }: PressableStateCallbackType): ViewStyle => ({
    minWidth: MIN_TOUCH_TARGET,
    minHeight: MIN_TOUCH_TARGET,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    opacity: pressed && !disabled ? pressedOpacity : 1,
  });

  function press() {
    vibrateForButton();
    onPress();
  }

  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={press} style={buttonStyle}>
      <Text variant={labelVariant} style={{ textAlign: "center", color }}>
        {label}
      </Text>
    </Pressable>
  );
}
