import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuthStore } from "@/features/auth/auth-store";
import { Button } from "@/shared/components/button";
import { SignOutIcon } from "@/shared/components/icons/sign-out-icon";
import { Ornament } from "@/shared/components/ornament";
import { fontSizes, fonts, gradients, lineHeights, palette, spacing } from "@/shared/theme";

const ORNAMENT_SIZE = 256;
const SIGN_OUT_ICON_SIZE = 20;

// The Profile tab: the User's email at the top and Sign out at the bottom.
// The tab bar below already covers the bottom safe area.
export function ProfileScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);

  const containerStyle = [styles.container, { paddingTop: insets.top }];
  const signOutIcon = <SignOutIcon size={SIGN_OUT_ICON_SIZE} color={palette.cream50} />;

  return (
    <View style={containerStyle}>
      <Ornament size={ORNAMENT_SIZE} opacity={0.3} style={styles.ornament} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text accessibilityRole="header" style={styles.title}>
            {t("profile.title")}
          </Text>
          <Text numberOfLines={1} style={styles.email}>
            {user?.email}
          </Text>
        </View>

        <Button variant="danger" label={t("profile.signOut")} icon={signOutIcon} onPress={() => void signOut()} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
    backgroundImage: gradients.cream,
  },
  ornament: {
    position: "absolute",
    top: -80,
    right: -96,
  },
  // Fills the screen, so Sign out rests at the bottom until the content is taller than the screen.
  content: {
    flexGrow: 1,
    justifyContent: "space-between",
    gap: spacing["2xl"],
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  header: {
    gap: spacing["2xs"],
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: fontSizes["4xl"],
    lineHeight: lineHeights["4xl"],
    color: palette.forest700,
  },
  email: {
    fontSize: fontSizes.lg,
    color: palette.inkMuted,
  },
});
