import type { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";

type HomeIconProps = {
  size: number;
  color: ColorValue;
  filled: boolean;
};

// A house, filled when its tab is selected and outlined otherwise.
export function HomeIcon({ size, color, filled }: HomeIconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? color : "none"}
      stroke={color}
      strokeWidth={1.6}
      strokeLinejoin="round"
    >
      <Path d="M3.5 10.5 12 3.5l8.5 7V19a1.5 1.5 0 0 1-1.5 1.5h-4v-6h-6v6H5A1.5 1.5 0 0 1 3.5 19Z" />
    </Svg>
  );
}
