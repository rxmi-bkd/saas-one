import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, type ViewStyle } from "react-native";

import { Icon } from "@/components/icon";
import { Text } from "@/components/text";
import type { OptionMark } from "@/features/episode/option-marks";
import { edgeShadow, palette, radii, spacing, withOpacity } from "@/theme";

type OptionRowProps = {
  text: string;
  mark: OptionMark;
  /** What stands before the text. */
  leading?: ReactNode;
  /** What stands after the text, instead of the icon of the mark. */
  trailing?: ReactNode;
  /** What a screen reader says after the text, instead of the mark. */
  spokenStatus?: string;
  disabled: boolean;
  onPress: () => void;
};

const ICON_SIZE = 20;

const markStyles: Record<OptionMark, { row: ViewStyle; textColor: string; icon: ReactNode }> = {
  none: {
    row: {
      borderColor: palette.cream300,
      backgroundColor: palette.white,
      boxShadow: edgeShadow(palette.cream300),
    },
    textColor: palette.ink,
    icon: null,
  },
  picked: {
    row: {
      borderColor: palette.gold500,
      backgroundColor: withOpacity(palette.gold200, 0.4),
      boxShadow: edgeShadow(palette.gold500),
    },
    textColor: palette.ink,
    icon: null,
  },
  right: {
    row: {
      borderColor: palette.forest500,
      backgroundColor: withOpacity(palette.forest500, 0.1),
      boxShadow: edgeShadow(palette.forest500),
    },
    textColor: palette.forest800,
    icon: <Icon name="check" size={ICON_SIZE} color={palette.forest500} />,
  },
  wrong: {
    row: {
      borderColor: palette.danger400,
      backgroundColor: palette.danger50,
      boxShadow: edgeShadow(palette.danger400),
    },
    textColor: palette.danger800,
    icon: <Icon name="cross" size={ICON_SIZE} color={palette.danger400} />,
  },
};

// An option of an Interaction, green or red once the answer is checked.
export function OptionRow({ text, mark, leading, trailing, spokenStatus, disabled, onPress }: OptionRowProps) {
  const { t } = useTranslation();
  const { row, textColor, icon } = markStyles[mark];
  const isMarked = mark === "right" || mark === "wrong";
  const label = isMarked && spokenStatus === undefined ? t(`episode.option.${mark}`, { option: text }) : text;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityValue={spokenStatus === undefined ? undefined : { text: spokenStatus }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        {
          minHeight: 48,
          flexDirection: "row",
          alignItems: "center",
          gap: spacing.sm,
          paddingVertical: 10,
          paddingHorizontal: spacing.sm,
          borderWidth: 2,
          borderRadius: radii["2xl"],
        },
        row,
        pressed && { backgroundColor: palette.cream200 },
      ]}
    >
      {leading}
      <Text variant="cardNote" style={{ flex: 1, color: textColor }}>
        {text}
      </Text>
      {trailing === undefined ? icon : trailing}
    </Pressable>
  );
}
