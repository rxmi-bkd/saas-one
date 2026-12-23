import { useHeaderHeight } from "expo-router/react-navigation";
import type { ReactNode } from "react";
import { View, type ViewStyle, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { FormScrollView } from "@/components/form-scroll-view";
import { Ornament } from "@/components/ornament";
import { gradients, palette, spacing } from "@/theme";

type CornerOrnamentProps = {
  // Size of the ornament, as a fraction of the smaller window dimension.
  size: number;
  // Offsets from each edge, as fractions of the ornament's own size. Negative values push it off screen.
  // An edge left out is not set; 0 is a valid offset.
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
};

type OnboardingLayoutProps = {
  children: ReactNode;
  // The page holds fields: the whole of it scrolls, and what rests at its bottom moves up with the keyboard.
  isForm?: boolean;
};

const TOP_RIGHT_SIZE_RATIO = 0.65;
const TOP_RIGHT_OFFSET_RATIOS = { top: -0.3, right: -0.35 };

const BOTTOM_LEFT_SIZE_RATIO = 0.75;
const BOTTOM_LEFT_OFFSET_RATIOS = { bottom: -0.35, left: -0.4 };

function CornerOrnament({ size, top, right, bottom, left }: CornerOrnamentProps) {
  const { width, height } = useWindowDimensions();
  const ornamentSize = Math.min(width, height) * size;
  const toOffset = (ratio?: number) => (ratio === undefined ? undefined : ratio * ornamentSize);

  const positionStyle = {
    top: toOffset(top),
    right: toOffset(right),
    bottom: toOffset(bottom),
    left: toOffset(left),
  };

  const style: ViewStyle = { position: "absolute", ...positionStyle };
  return <Ornament size={ornamentSize} color={palette.gold300} opacity={0.15} style={style} />;
}

export function OnboardingLayout({ children, isForm = false }: OnboardingLayoutProps) {
  const insets = useSafeAreaInsets();
  // The header is transparent and drawn over the page. Its height includes the status bar, and is 0 without a header.
  const headerHeight = useHeaderHeight();
  const paddingTop = Math.max(insets.top, headerHeight) + spacing.xs;
  const contentPadding = { paddingHorizontal: spacing.xl, paddingBottom: insets.bottom + spacing.sm };

  // The padding at the top stays outside the scroll view, so that nothing scrolls under the back button.
  const body = isForm ? (
    <View style={{ flex: 1, paddingTop }}>
      <FormScrollView onKeyboard="reflow" contentStyle={contentPadding}>
        {children}
      </FormScrollView>
    </View>
  ) : (
    <View style={{ flex: 1, paddingTop, ...contentPadding }}>{children}</View>
  );

  return (
    <View style={{ flex: 1, backgroundImage: gradients.forest }}>
      <CornerOrnament size={TOP_RIGHT_SIZE_RATIO} {...TOP_RIGHT_OFFSET_RATIOS} />
      <CornerOrnament size={BOTTOM_LEFT_SIZE_RATIO} {...BOTTOM_LEFT_OFFSET_RATIOS} />
      {body}
    </View>
  );
}
