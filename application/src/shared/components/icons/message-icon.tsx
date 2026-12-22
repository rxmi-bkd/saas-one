import type { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";

type MessageIconProps = {
  size: number;
  color: ColorValue;
};

// A speech bubble with two lines of text.
export function MessageIcon({ size, color }: MessageIconProps) {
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
      <Path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17A1.5 1.5 0 0 1 4 15.5Z" />
      <Path d="M8.5 9h7M8.5 12.5h4.5" />
    </Svg>
  );
}
