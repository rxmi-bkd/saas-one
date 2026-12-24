import { View } from "react-native";
import Animated, { cubicBezier, useReducedMotion } from "react-native-reanimated";

import { gradients, palette, radii, withOpacity } from "@/theme";

type ProgressBarProps = {
  // From 0 to 1.
  progress: number;
};

const easeInOut = cubicBezier(0.77, 0, 0.175, 1);

// A gold bar filling a cream track, smoothly when the progress changes. It is decorative: the count beside it carries
// the meaning.
export function ProgressBar({ progress }: ProgressBarProps) {
  const isMotionReduced = useReducedMotion();

  return (
    <View
      style={{
        flex: 1,
        height: 12,
        overflow: "hidden",
        borderRadius: radii.full,
        backgroundColor: palette.cream200,
      }}
    >
      {/* Absolute, so that nothing else is laid out again while its width changes. */}
      <Animated.View
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: `${progress * 100}%`,
          borderRadius: radii.full,
          backgroundImage: gradients.gold,
          boxShadow: `inset 0 1px 0 ${withOpacity(palette.white, 0.55)}`,
          transitionProperty: "width",
          transitionDuration: isMotionReduced ? 0 : 300,
          transitionTimingFunction: easeInOut,
        }}
      />
    </View>
  );
}
