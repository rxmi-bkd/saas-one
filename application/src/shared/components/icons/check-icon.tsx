import type { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";

type CheckIconProps = {
  size: number;
  color: ColorValue;
};

// A check mark.
export function CheckIcon({ size, color }: CheckIconProps) {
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
      <Path d="m5 12.5 4.5 4.5L19 7.5" />
    </Svg>
  );
}
