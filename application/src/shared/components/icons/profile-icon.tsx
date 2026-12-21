import type { ColorValue } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

type ProfileIconProps = {
  size: number;
  color: ColorValue;
  filled: boolean;
};

// A person, filled when its tab is selected and outlined otherwise.
export function ProfileIcon({ size, color, filled }: ProfileIconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? color : "none"}
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
    >
      <Circle cx={12} cy={8} r={4} />
      <Path d="M4.5 20.5a7.5 7.5 0 0 1 15 0Z" strokeLinejoin="round" />
    </Svg>
  );
}
