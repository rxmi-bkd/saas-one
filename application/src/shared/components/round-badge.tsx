import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { gradients, palette, radii, withOpacity } from "@/shared/theme";

type RoundBadgeProps = {
  variant: "success" | "danger";
  // The icon in the middle.
  children: ReactNode;
};

const HALO_SIZE = 104;
const DISC_SIZE = 72;

// A large icon on a disc with a soft halo, at the top of a screen.
export function RoundBadge({ variant, children }: RoundBadgeProps) {
  const variantStyles = variants[variant];
  const haloStyle = [styles.halo, variantStyles.halo];
  const discStyle = [styles.disc, variantStyles.disc];

  return (
    <View style={haloStyle}>
      <View style={discStyle}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  halo: {
    width: HALO_SIZE,
    height: HALO_SIZE,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
  },
  disc: {
    width: DISC_SIZE,
    height: DISC_SIZE,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
  },
});

const variants = {
  success: StyleSheet.create({
    halo: { backgroundColor: withOpacity(palette.gold300, 0.3) },
    disc: {
      backgroundImage: gradients.forest,
      boxShadow: `0 10px 15px -3px ${withOpacity(palette.forest800, 0.2)}`,
    },
  }),
  danger: StyleSheet.create({
    halo: { backgroundColor: withOpacity(palette.danger700, 0.1) },
    disc: {
      backgroundImage: gradients.danger,
      boxShadow: `0 10px 15px -3px ${withOpacity(palette.danger800, 0.2)}`,
    },
  }),
};
