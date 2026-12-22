import type { ColorValue } from "react-native";
import Svg, { Path, Rect } from "react-native-svg";

type EnvelopeIconProps = {
  size: number;
  color: ColorValue;
};

// A closed envelope.
export function EnvelopeIcon({ size, color }: EnvelopeIconProps) {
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
      <Rect x={3} y={5} width={18} height={14} rx={3} />
      <Path d="m4 7 8 6 8-6" />
    </Svg>
  );
}
