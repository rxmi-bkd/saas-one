import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Icon } from "@/components/icon";
import { fontSizes, fontWeights, gradients, palette, radii, spacing } from "@/theme";

type ChoiceRowProps = {
  label: string;
  detail?: string;
  selected: boolean;
  onPress: () => void;
  icon?: ReactNode;
};

const BOX_SIZE = 24;
const CHECK_SIZE = 14;

export function ChoiceRow({ label, detail, selected, onPress, icon }: ChoiceRowProps) {
  const rowStyle = [styles.row, selected && styles.rowSelected];
  const boxStyle = [styles.box, selected && styles.boxSelected];

  return (
    <Pressable onPress={onPress} style={rowStyle}>
      {icon}
      <View style={styles.text}>
        <Text style={styles.label}>{label}</Text>
        {detail ? <Text style={styles.detail}>{detail}</Text> : null}
      </View>
      <View style={boxStyle}>{selected && <Icon name="check" size={CHECK_SIZE} color={palette.forest800} />}</View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii["2xl"],
    borderWidth: 2,
    borderColor: "transparent",
    backgroundColor: palette.cream50,
  },
  rowSelected: {
    borderColor: palette.gold400,
  },
  text: {
    flex: 1,
  },
  label: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.medium,
    color: palette.forest800,
  },
  detail: {
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
  },
  box: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
    borderWidth: 2,
    borderColor: palette.gold400,
  },
  boxSelected: {
    backgroundImage: gradients.gold,
  },
});
