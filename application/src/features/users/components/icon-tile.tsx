import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { palette, radii, withOpacity } from "@/shared/theme";

type IconTileProps = {
  variant: "forest" | "gold";
  // The icon in the middle.
  children: ReactNode;
};

const SIZE = 36;

// The tinted square behind the icon of a settings row.
export function IconTile({ variant, children }: IconTileProps) {
  const tileStyle = [styles.tile, variantStyles[variant]];
  return <View style={tileStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  tile: {
    width: SIZE,
    height: SIZE,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.xl,
  },
});

const variantStyles = StyleSheet.create({
  forest: { backgroundColor: withOpacity(palette.forest500, 0.15) },
  gold: { backgroundColor: withOpacity(palette.gold300, 0.5) },
});
