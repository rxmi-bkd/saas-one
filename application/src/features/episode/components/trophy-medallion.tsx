import Svg, { Path } from "react-native-svg";

import { MEDALLION_EMBLEM_SIZE, Medallion } from "@/features/episode/components/medallion";
import { palette } from "@/theme";

// A trophy on a gold medallion, for a finished Episode.
export function TrophyMedallion() {
  return (
    <Medallion variant="gold">
      <Svg
        width={MEDALLION_EMBLEM_SIZE}
        height={MEDALLION_EMBLEM_SIZE}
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
    </Medallion>
  );
}
