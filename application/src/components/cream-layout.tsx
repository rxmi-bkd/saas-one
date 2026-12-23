import { useHeaderHeight } from "expo-router/react-navigation";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Ornament } from "@/components/ornament";
import { palette, spacing } from "@/theme";

const ORNAMENT_SIZE = 256;

type CreamLayoutProps = {
  children: ReactNode;
  // Where the content rests when it is shorter than the screen.
  align?: "center" | "top";
};

// The layout of the cream pages: a corner ornament and scrollable content, below the native header if there is one.
export function CreamLayout({ children, align = "center" }: CreamLayoutProps) {
  const insets = useSafeAreaInsets();
  // The header is opaque, so the page starts below it and below the status bar. Its height is 0 without a header.
  const headerHeight = useHeaderHeight();
  const hasHeader = headerHeight > 0;
  const containerStyle = [styles.container, { paddingTop: hasHeader ? 0 : insets.top }];
  const contentStyle = [styles.content, alignStyles[align], { paddingBottom: insets.bottom + spacing.xl }];

  return (
    <View style={containerStyle}>
      <Ornament size={ORNAMENT_SIZE} opacity={0.3} style={styles.ornament} />
      {/* It measures itself from its parent, which starts below the header, hence the offset. */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={headerHeight}
        style={styles.keyboardAvoiding}
      >
        <ScrollView contentContainerStyle={contentStyle} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
    backgroundColor: palette.cream100,
  },
  ornament: {
    position: "absolute",
    top: -80,
    right: -96,
  },
  keyboardAvoiding: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    gap: spacing["2xl"],
  },
});

const alignStyles = StyleSheet.create({
  center: {
    justifyContent: "center",
  },
  top: {
    paddingTop: spacing.xl,
  },
});
