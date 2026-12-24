import type { ReactNode } from "react";
import { View, type ViewStyle } from "react-native";

import { gradients, palette, radii, shadows, withOpacity } from "@/theme";

type MedallionProps = {
  variant: "gold" | "danger";
  // The emblem in the middle, of the size MEDALLION_EMBLEM_SIZE.
  children: ReactNode;
};

const HALO_SIZE = 160;
const MEDALLION_SIZE = 112;
export const MEDALLION_EMBLEM_SIZE = 56;

const variants: Record<MedallionProps["variant"], { halo: ViewStyle; medallion: ViewStyle }> = {
  gold: {
    halo: { backgroundColor: withOpacity(palette.gold300, 0.15) },
    medallion: {
      backgroundImage: gradients.goldBright,
      outlineColor: withOpacity(palette.gold200, 0.7),
      boxShadow: shadows.goldRelief,
    },
  },
  danger: {
    halo: { backgroundColor: withOpacity(palette.danger400, 0.15) },
    medallion: {
      backgroundImage: gradients.dangerBright,
      outlineColor: withOpacity(palette.danger300, 0.6),
      boxShadow: shadows.dangerRelief,
    },
  },
};

// The large emblem at the end of an Episode, on a medallion in a soft halo. It is decorative.
export function Medallion({ variant, children }: MedallionProps) {
  const { halo, medallion } = variants[variant];
  const haloStyle: ViewStyle = {
    width: HALO_SIZE,
    height: HALO_SIZE,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
    ...halo,
  };
  const medallionStyle: ViewStyle = {
    width: MEDALLION_SIZE,
    height: MEDALLION_SIZE,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
    outlineWidth: 2,
    outlineOffset: 3,
    ...medallion,
  };

  return (
    <View style={haloStyle}>
      <View style={medallionStyle}>{children}</View>
    </View>
  );
}
