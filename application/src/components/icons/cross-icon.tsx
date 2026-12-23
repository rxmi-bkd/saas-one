import type { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";

type CrossIconProps = {
  size: number;
  color: ColorValue;
};

// A diagonal cross.
export function CrossIcon({ size, color }: CrossIconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  );
}
