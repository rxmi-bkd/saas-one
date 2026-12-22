import type { ReactNode } from "react";
import { StyleSheet, View, type ViewProps } from "react-native";

import { palette, radii, withOpacity } from "@/shared/theme";

type ListCardProps = Omit<ViewProps, "style"> & {
  children: ReactNode;
};

// A cream card, usually holding ListRows with a thin line between them.
export function ListCard({ children, ...props }: ListCardProps) {
  return (
    <View style={styles.card} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  // The lines between the rows are the card's own background showing through the gap.
  card: {
    gap: 1,
    overflow: "hidden",
    borderRadius: radii["3xl"],
    borderWidth: 1,
    borderColor: palette.cream200,
    backgroundColor: palette.cream200,
    boxShadow: `0 10px 15px -3px ${withOpacity(palette.forest800, 0.05)}`,
  },
});
