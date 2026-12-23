import type { ColorValue } from "react-native";
import Svg, { Path, Rect } from "react-native-svg";

type PadlockIconProps = {
  size: number;
  color: ColorValue;
};

// A closed padlock.
export function PadlockIcon({ size, color }: PadlockIconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Rect x={4.5} y={10.5} width={15} height={10} rx={2.5} />
      <Path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </Svg>
  );
}
