import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Ornament } from "@/shared/components/ornament";
import { palette, spacing } from "@/shared/theme";

const ORNAMENT_SIZE = 256;

type CreamLayoutProps = {
  children: ReactNode;
};

// The layout of the cream pages: a corner ornament and centered, scrollable content.
export function CreamLayout({ children }: CreamLayoutProps) {
  const insets = useSafeAreaInsets();
  const contentStyle = [styles.content, { paddingTop: insets.top, paddingBottom: insets.bottom + spacing.xl }];

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
      <Ornament size={ORNAMENT_SIZE} opacity={0.3} style={styles.ornament} />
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
  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    gap: spacing["2xl"],
  },
});
