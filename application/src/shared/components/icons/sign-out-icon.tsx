import type { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";

type SignOutIconProps = {
  size: number;
  color: ColorValue;
};

// An arrow leaving through a door.
export function SignOutIcon({ size, color }: SignOutIconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Path d="M14 4.5H7A2.5 2.5 0 0 0 4.5 7v10A2.5 2.5 0 0 0 7 19.5h7" />
      <Path d="M10.5 12h10M17 8.5l3.5 3.5-3.5 3.5" />
    </Svg>
  );
}
