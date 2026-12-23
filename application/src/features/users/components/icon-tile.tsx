import type { ReactNode } from "react";
import { View } from "react-native";

import { palette, radii, withOpacity } from "@/theme";

type IconTileProps = {
  // The icon in the middle.
  children: ReactNode;
};

const SIZE = 36;

// The tinted square behind the icon of a settings row.
export function IconTile({ children }: IconTileProps) {
  return (
    <View
      style={{
        width: SIZE,
        height: SIZE,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: radii.xl,
        backgroundColor: withOpacity(palette.forest500, 0.15),
      }}
    >
      {children}
    </View>
  );
}
