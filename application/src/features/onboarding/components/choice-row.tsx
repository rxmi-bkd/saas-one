import type { ReactNode } from "react";
import { Pressable, View, type ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";

import { Text } from "@/components/text";
import { gradients, palette, radii, spacing } from "@/theme";

type ChoiceRowProps = {
  label: string;
  detail?: string;
  selected: boolean;
  onPress: () => void;
  icon?: ReactNode;
};

const BOX_SIZE = 24;

function Check() {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={palette.forest800} strokeWidth={3.5}>
      <Path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function ChoiceRow({ label, detail, selected, onPress, icon }: ChoiceRowProps) {
  const rowStyle: ViewStyle = {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii["2xl"],
    borderWidth: 2,
    borderColor: selected ? palette.gold400 : "transparent",
    backgroundColor: palette.cream50,
  };
  const boxStyle: ViewStyle = {
    width: BOX_SIZE,
    height: BOX_SIZE,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
    borderWidth: 2,
    borderColor: palette.gold400,
    backgroundImage: selected ? gradients.gold : undefined,
  };

  return (
    <Pressable onPress={onPress} style={rowStyle}>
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
      <View style={boxStyle}>{selected && <Check />}</View>
    </Pressable>
  );
}
