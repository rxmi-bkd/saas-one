import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

import { ListCard } from "@/shared/components/list-card";
import { fontSizes, fontWeights, palette, spacing } from "@/shared/theme";

type SettingsSectionProps = {
  title: string;
  // The ListRows of the section.
  children: ReactNode;
};

// A titled group of rows on the Profile tab.
export function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <ListCard>{children}</ListCard>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.xs,
  },
  title: {
    paddingLeft: spacing["2xs"],
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    letterSpacing: 0.35,
    textTransform: "uppercase",
    color: palette.inkMuted,
  },
});
