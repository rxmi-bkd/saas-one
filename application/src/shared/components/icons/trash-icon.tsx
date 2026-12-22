import type { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";

type TrashIconProps = {
  size: number;
  color: ColorValue;
};

// A trash can.
export function TrashIcon({ size, color }: TrashIconProps) {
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
      <Path d="M4.5 7h15M9.5 7V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v2" />
      <Path d="M6.5 7l.8 11.6A2 2 0 0 0 9.3 20.5h5.4a2 2 0 0 0 2-1.9L17.5 7M10 11v5.5M14 11v5.5" />
    </Svg>
  );
}
