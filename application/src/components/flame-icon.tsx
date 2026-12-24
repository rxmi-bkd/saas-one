import Svg, { Path } from "react-native-svg";

type FlameIconProps = {
  size: number;
  color: string;
};

// The flame of the Streak. Drawn here because the Material Symbol is only an outline. It is decorative.
export function FlameIcon({ size, color }: FlameIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M12 2.5c.5 3-1.5 4.5-3 6.5-1.4 1.9-2.5 3.6-2.5 6A5.5 5.5 0 0 0 12 20.5a5.5 5.5 0 0 0 5.5-5.5c0-2.2-1-3.9-2-5-.2 1.5-1 2.5-2 2.8.6-3.3-.2-7.6-1.5-10.3Z"
        fill={color}
      />
    </Svg>
  );
}
