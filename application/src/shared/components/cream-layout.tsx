import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Ornament } from "@/shared/components/ornament";
import { palette, spacing } from "@/shared/theme";

const ORNAMENT_SIZE = 256;

type CreamLayoutProps = {
  children: ReactNode;
  // Pinned above the scrollable content, top left (e.g. a back button).
  header?: ReactNode;
};

// The layout of the cream pages: a corner ornament, an optional header and centered, scrollable content.
export function CreamLayout({ children, header }: CreamLayoutProps) {
  const insets = useSafeAreaInsets();
  const containerStyle = [styles.container, { paddingTop: insets.top }];
  const contentStyle = [styles.content, { paddingBottom: insets.bottom + spacing.xl }];

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={containerStyle}>
      <Ornament size={ORNAMENT_SIZE} opacity={0.3} style={styles.ornament} />
      {header !== undefined ? <View style={styles.header}>{header}</View> : null}
      <ScrollView contentContainerStyle={contentStyle} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.cream100,
  },
  ornament: {
    position: "absolute",
    top: -80,
    right: -96,
  },
  header: {
    alignItems: "flex-start",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    gap: spacing["2xl"],
  },
});
