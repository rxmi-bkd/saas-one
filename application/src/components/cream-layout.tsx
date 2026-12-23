import { useHeaderHeight } from "expo-router/react-navigation";
import type { ReactNode } from "react";
import { View, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CreamOrnament } from "@/components/cream-ornament";
import { FormScrollView } from "@/components/form-scroll-view";
import { palette, spacing } from "@/theme";

type CreamLayoutProps = {
  children: ReactNode;
  // Where the content rests when it is shorter than the screen.
  align?: "center" | "top";
};

const alignStyles: Record<NonNullable<CreamLayoutProps["align"]>, ViewStyle> = {
  center: { justifyContent: "center" },
  top: { paddingTop: spacing.xl },
};

// The layout of the cream pages: a corner ornament and scrollable content, below the native header if there is one.
export function CreamLayout({ children, align = "center" }: CreamLayoutProps) {
  const insets = useSafeAreaInsets();
  // The header is opaque, so the page starts below it and below the status bar. Its height is 0 without a header.
  const hasHeader = useHeaderHeight() > 0;

  const contentStyle: ViewStyle = {
    paddingHorizontal: spacing.lg,
    paddingBottom: insets.bottom + spacing.xl,
    gap: spacing["2xl"],
    ...alignStyles[align],
  };

  return (
    <View
      style={{
        flex: 1,
        overflow: "hidden",
        paddingTop: hasHeader ? 0 : insets.top,
        backgroundColor: palette.cream100,
      }}
    >
      <CreamOrnament />
      <FormScrollView contentStyle={contentStyle}>{children}</FormScrollView>
    </View>
  );
}
