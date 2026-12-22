import type { ColorValue } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

type GlobeIconProps = {
  size: number;
  color: ColorValue;
};

// A globe, for the language of the app.
export function GlobeIcon({ size, color }: GlobeIconProps) {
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
      <Circle cx={12} cy={12} r={8.5} />
      <Path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5Z" />
    </Svg>
  );
}
