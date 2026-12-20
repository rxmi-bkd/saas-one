import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BACK_BUTTON_SIZE, BackButton } from "@/shared/components/back-button";
import { Ornament } from "@/shared/components/ornament";
import { palette, spacing } from "@/shared/theme";

const ORNAMENT_SIZE = 256;

type CreamLayoutProps = {
  children: ReactNode;
  // Pins a back button to the top left.
  showBackButton?: boolean;
};

// The layout of the cream pages: a corner ornament and centered, scrollable content.
export function CreamLayout({ children, showBackButton = false }: CreamLayoutProps) {
  const insets = useSafeAreaInsets();
  const backButtonTop = insets.top + spacing.md;
  // The content starts below the back button so it never scrolls under it.
  const contentTop = showBackButton ? backButtonTop + BACK_BUTTON_SIZE : insets.top;
  const contentStyle = [styles.content, { paddingTop: contentTop, paddingBottom: insets.bottom + spacing.xl }];
  const backButtonStyle = [styles.backButton, { top: backButtonTop }];

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
      <Ornament size={ORNAMENT_SIZE} opacity={0.3} style={styles.ornament} />
      <ScrollView contentContainerStyle={contentStyle} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      {showBackButton ? (
        <View style={backButtonStyle}>
          <BackButton surface="light" />
        </View>
      ) : null}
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
  backButton: {
    position: "absolute",
    left: spacing.lg,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    gap: spacing["2xl"],
  },
});
