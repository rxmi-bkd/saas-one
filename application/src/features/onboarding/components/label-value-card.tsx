import { View } from "react-native";

import { Text } from "@/components/text";
import { Card } from "@/features/onboarding/components/card";
import { palette, spacing } from "@/theme";

export type LabelValue = {
  label: string;
  value: string;
};

type LabelValueCardProps = {
  rows: LabelValue[];
};

export function LabelValueCard({ rows }: LabelValueCardProps) {
  return (
    <Card>
      {rows.map(({ label, value }, index) => {
        const isLast = index === rows.length - 1;

        return (
          <View
            key={label}
            style={[
              { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingVertical: spacing.md },
              !isLast && { borderBottomWidth: 1, borderBottomColor: palette.cream200 },
            ]}
          >
            <Text variant="callout" style={{ flex: 1, color: palette.inkMuted }}>
              {label}
            </Text>
            <Text variant="calloutSemibold" style={{ color: palette.forest800 }}>
              {value}
            </Text>
          </View>
        );
      })}
    </Card>
  );
}
