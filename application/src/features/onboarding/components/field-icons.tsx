import Svg, { Circle, Path, Rect } from "react-native-svg";

import { palette } from "@/shared/theme";

const SIZE = 20;

type FieldIconProps = {
  children: React.ReactNode;
};

function FieldIcon({ children }: FieldIconProps) {
  return (
    <Svg width={SIZE} height={SIZE} viewBox="0 0 24 24" fill="none" stroke={palette.inkMuted} strokeWidth={1.6}>
      {children}
    </Svg>
  );
}

export function PersonIcon() {
  return (
    <FieldIcon>
      <Circle cx={12} cy={8} r={4} />
      <Path d="M4.5 20.5c.8-3.8 3.9-6 7.5-6s6.7 2.2 7.5 6" strokeLinecap="round" />
    </FieldIcon>
  );
}

export function EnvelopeIcon() {
  return (
    <FieldIcon>
      <Rect x={3} y={5} width={18} height={14} rx={3} />
      <Path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </FieldIcon>
  );
}

export function PadlockIcon() {
  return (
    <FieldIcon>
      <Rect x={4.5} y={10.5} width={15} height={10} rx={2.5} />
      <Path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" strokeLinecap="round" />
    </FieldIcon>
  );
}

export function EyeIcon() {
  return (
    <FieldIcon>
      <Path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <Circle cx={12} cy={12} r={3} />
    </FieldIcon>
  );
}

export function EyeOffIcon() {
  return (
    <FieldIcon>
      <Path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <Circle cx={12} cy={12} r={3} />
      <Path d="M4 4l16 16" strokeLinecap="round" />
    </FieldIcon>
  );
}
