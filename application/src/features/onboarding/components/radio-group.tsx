import type { ReactNode } from "react";
import { View } from "react-native";

import { spacing } from "@/theme";

type RadioGroupProps = {
  // The ChoiceRows of a question that takes one answer.
  children: ReactNode;
};

export function RadioGroup({ children }: RadioGroupProps) {
  return (
    <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
      {children}
    </View>
  );
}
