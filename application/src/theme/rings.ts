import type { ViewStyle } from "react-native";

import { palette, withOpacity } from "./colors";

function ring(color: string): ViewStyle {
  return { outlineWidth: 2, outlineOffset: 3, outlineColor: color };
}

// The thin ring that frames a card, a banner or a medallion, a little apart from its edge.
export const rings = {
  cream: ring(withOpacity(palette.gold300, 0.7)),
  gold: ring(withOpacity(palette.gold200, 0.7)),
  danger: ring(withOpacity(palette.danger300, 0.6)),
} as const;
