import { type ComponentRef, type ReactNode, useEffect, useRef } from "react";
import { AccessibilityInfo, View } from "react-native";

type FirstReadProps = {
  isHeader?: boolean;
  children: ReactNode;
};

// What a screen reader reads when a Step or the end of the Episode takes the place of the previous one. Without it,
// the screen reader would stay on a button that is gone, or say nothing of the change.
export function FirstRead({ isHeader = false, children }: FirstReadProps) {
  const ref = useRef<ComponentRef<typeof View>>(null);

  useEffect(() => {
    if (ref.current !== null) AccessibilityInfo.sendAccessibilityEvent(ref.current, "focus");
  }, []);

  return (
    <View ref={ref} accessible accessibilityRole={isHeader ? "header" : undefined}>
      {children}
    </View>
  );
}
