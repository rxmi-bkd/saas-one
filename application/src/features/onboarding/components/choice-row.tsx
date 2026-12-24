import type { ReactNode } from "react";
import { Pressable, type PressableStateCallbackType, View, type ViewStyle } from "react-native";

import { Icon } from "@/components/icon";
import { Text } from "@/components/text";
import { gradients, palette, radii, spacing } from "@/theme";
import { vibrateForChoice } from "@/utils/vibrate";

type ChoiceRowProps = {
  // "radio" when the question takes one answer, inside a RadioGroup. "checkbox" when it takes several.
  role: "radio" | "checkbox";
  label: string;
  detail?: string;
  selected: boolean;
  onPress: () => void;
  icon?: ReactNode;
};

const BOX_SIZE = 24;
const CHECK_SIZE = 14;

export function ChoiceRow({ role, label, detail, selected, onPress, icon }: ChoiceRowProps) {
  const rowStyle = ({ pressed }: PressableStateCallbackType): ViewStyle => ({
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii["2xl"],
    borderWidth: 2,
    borderColor: selected ? palette.gold400 : "transparent",
    backgroundColor: pressed ? palette.cream100 : palette.cream50,
  });

  function press() {
    vibrateForChoice();
    onPress();
  }

  return (
    <Pressable accessibilityRole={role} accessibilityState={{ checked: selected }} onPress={press} style={rowStyle}>
      {icon}
      <View style={{ flex: 1 }}>
        <Text variant="bodyMedium" style={{ color: palette.forest800 }}>
          {label}
        </Text>
        {detail ? (
          <Text variant="caption" style={{ color: palette.inkMuted }}>
            {detail}
          </Text>
        ) : null}
      </View>
      <View
        style={{
          width: BOX_SIZE,
          height: BOX_SIZE,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: radii.full,
          borderWidth: 2,
          borderColor: palette.gold400,
          backgroundImage: selected ? gradients.gold : undefined,
        }}
      >
        {selected && <Icon name="check" size={CHECK_SIZE} color={palette.forest800} />}
      </View>
    </Pressable>
  );
}
