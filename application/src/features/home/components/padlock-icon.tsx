import Svg, { Path, Rect } from "react-native-svg";

type PadlockIconProps = {
  size: number;
  color: string;
};

// Drawn here because the Material Symbol is only an outline.
export function PadlockIcon({ size, color }: PadlockIconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Rect x={5} y={10.5} width={14} height={10} rx={2.5} fill={color} />
      <Path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </Svg>
  );
}
