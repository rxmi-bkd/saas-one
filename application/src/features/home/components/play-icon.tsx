import Svg, { Path } from "react-native-svg";

type PlayIconProps = {
  size: number;
  color: string;
};

// Drawn here because the Material Symbol is only an outline.
export function PlayIcon({ size, color }: PlayIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"
        fill={color}
        stroke={color}
        strokeWidth={1}
        strokeLinejoin="round"
      />
    </Svg>
  );
}
