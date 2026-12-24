import { View } from "react-native";
import Svg, { Path } from "react-native-svg";

import { gradients, palette, radii, shadows, withOpacity } from "@/theme";

const HALO_SIZE = 160;
const MEDALLION_SIZE = 112;
const TROPHY_SIZE = 56;

// A trophy on a gold medallion, in a soft halo. It is decorative.
export function TrophyMedallion() {
  return (
    <View
      style={{
        width: HALO_SIZE,
        height: HALO_SIZE,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: radii.full,
        backgroundColor: withOpacity(palette.gold300, 0.15),
      }}
    >
      <View
        style={{
          width: MEDALLION_SIZE,
          height: MEDALLION_SIZE,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: radii.full,
          backgroundImage: gradients.goldBright,
          outlineWidth: 2,
          outlineOffset: 3,
          outlineColor: withOpacity(palette.gold200, 0.7),
          boxShadow: shadows.goldRelief,
        }}
      >
        <Svg
          width={TROPHY_SIZE}
          height={TROPHY_SIZE}
          viewBox="0 0 24 24"
          fill="none"
          stroke={palette.forest800}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0V4Z" />
          <Path d="M7.5 6H4.5v1.5A3 3 0 0 0 7.5 10.5M16.5 6h3v1.5a3 3 0 0 1-3 3" />
          <Path d="M12 13.5v3.5M8.5 20h7M9.5 20l.5-3h4l.5 3" />
        </Svg>
      </View>
    </View>
  );
}
