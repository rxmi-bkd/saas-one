import type { ReactNode } from "react";
import { View } from "react-native";

import { ListCard } from "@/components/list-card";
import { Text } from "@/components/text";
import { palette, spacing } from "@/theme";

type SettingsSectionProps = {
  title: string;
  // The ListRows of the section.
  children: ReactNode;
};

// A titled group of rows on the Profile tab.
export function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <View style={{ gap: spacing.xs }}>
      <Text
        variant="overline"
        accessibilityRole="header"
        style={{ paddingLeft: spacing["2xs"], color: palette.inkMuted }}
      >
        {title}
      </Text>
      <ListCard>{children}</ListCard>
    </View>
  );
}
