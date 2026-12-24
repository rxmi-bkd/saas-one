import Svg, { Path } from "react-native-svg";

type HeartIconProps = {
  variant: "filled" | "outline" | "broken";
  size: number;
  color: string;
  strokeWidth?: number;
};

const HEART = "M12 20.5s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 3c0 5.8-8 10.5-8 10.5Z";
const CRACK = "m12 7-1.5 4 3 2.5-1.5 4";

// Stands for a Life. Drawn here because no symbol of the platforms has the three forms. It is decorative.
export function HeartIcon({ variant, size, color, strokeWidth = 2 }: HeartIconProps) {
  if (variant === "filled") {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d={HEART} fill={color} />
      </Svg>
    );
  }

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Path d={HEART} />
      {variant === "broken" ? <Path d={CRACK} /> : null}
    </Svg>
  );
}
