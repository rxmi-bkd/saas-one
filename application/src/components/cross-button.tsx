import { Pressable } from "react-native";

import { Icon } from "@/components/icon";
import { palette, pressedOpacity, radii } from "@/theme";

type CrossButtonProps = {
  // What a screen reader says.
  label: string;
  onPress: () => void;
};

export const CROSS_BUTTON_SIZE = 48;

// The cross that closes or leaves what is on a cream card. Its background hides the text that scrolls under it.
export function CrossButton({ label, onPress }: CrossButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        width: CROSS_BUTTON_SIZE,
        height: CROSS_BUTTON_SIZE,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: radii.full,
        backgroundColor: palette.cream50,
        opacity: pressed ? pressedOpacity : 1,
      })}
    >
      <Icon name="cross" size={20} color={palette.inkMuted} />
    </Pressable>
  );
}
