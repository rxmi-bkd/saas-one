import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

import { fontSizes, fontWeights, fonts, palette, radii, spacing, withOpacity } from "@/shared/theme";

type SummaryCardProps = {
  children: ReactNode;
};

type SummaryRowProps = {
  label: string;
  value: string;
  // A smaller line under the value.
  detail?: string;
  // "display" draws the value in the serif, bigger; "plain" in bold body text.
  emphasis?: "display" | "plain";
  // The last row has no divider under it.
  last?: boolean;
};

export function SummaryCard({ children }: SummaryCardProps) {
  return <View style={styles.card}>{children}</View>;
}

export function SummaryRow({ label, value, detail, emphasis = "plain", last = false }: SummaryRowProps) {
  const rowStyle = [styles.row, !last && styles.rowDivider];
  const valueStyle = emphasis === "display" ? styles.valueDisplay : styles.valuePlain;

  return (
    <View style={rowStyle}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueColumn}>
        <Text style={valueStyle}>{value}</Text>
        {detail ? <Text style={styles.detail}>{detail}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: spacing.lg,
    borderRadius: radii["3xl"],
    borderWidth: 2,
    borderColor: withOpacity(palette.gold300, 0.7),
    backgroundColor: palette.cream50,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: palette.cream200,
  },
  label: {
    flex: 1,
    fontSize: fontSizes.base,
    color: palette.inkMuted,
  },
  valueColumn: {
    alignItems: "flex-end",
  },
  valueDisplay: {
    fontFamily: fonts.serif,
    fontSize: fontSizes["2xl"],
    color: palette.forest700,
  },
  valuePlain: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.semibold,
    color: palette.forest800,
  },
  detail: {
    fontSize: fontSizes.sm,
    color: palette.gold600,
  },
});
