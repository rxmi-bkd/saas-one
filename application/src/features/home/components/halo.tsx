import type { ViewStyle } from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";

import { palette, radii } from "@/theme";

const swell = {
  from: { transform: [{ scale: 1 }], opacity: 0.7 },
  to: { transform: [{ scale: 1.35 }], opacity: 0 },
};

const ringStyle: ViewStyle = {
  position: "absolute",
  top: -6,
  right: -6,
  bottom: -6,
  left: -6,
  borderWidth: 2,
  borderColor: palette.gold300,
  borderRadius: radii.full,
  pointerEvents: "none",
};

// A ring that swells and fades around its parent. With reduced motion, it stays still, slightly larger.
export function Halo() {
  const isMotionReduced = useReducedMotion();

  if (isMotionReduced) return <Animated.View style={[ringStyle, { transform: [{ scale: 1.12 }], opacity: 0.4 }]} />;

  return (
    <Animated.View
      style={[
        ringStyle,
        {
          animationName: swell,
          animationDuration: "2.4s",
          animationTimingFunction: "ease-out",
          animationIterationCount: "infinite",
        },
      ]}
    />
  );
}
