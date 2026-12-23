import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { ListRow } from "@/components/list-row";
import { Ornament } from "@/components/ornament";
import { useAuthStore } from "@/features/auth/auth-store";
import { useLanguageStore } from "@/features/internationalization/language-store";
import { LANGUAGE_NAMES } from "@/features/internationalization/languages";
import { openLegalDocument } from "@/features/legal/open-legal-document";
import { IconTile } from "@/features/users/components/icon-tile";
import { ChevronRightIcon } from "@/features/users/components/icons/chevron-right-icon";
import { GlobeIcon } from "@/features/users/components/icons/globe-icon";
import { PadlockIcon } from "@/features/users/components/icons/padlock-icon";
import { SignOutIcon } from "@/features/users/components/icons/sign-out-icon";
import { SettingsSection } from "@/features/users/components/settings-section";
import { TextButton } from "@/features/users/components/text-button";
import { fontSizes, fonts, gradients, lineHeights, palette, spacing } from "@/theme";

const ORNAMENT_SIZE = 256;
const ICON_SIZE = 20;
const CHEVRON_SIZE = 16;

// The Profile tab: the User's email, their settings in sections, then Sign out and Delete account.
// The Legal rows open their document in the in-app browser.
// The ScrollView asks for the inset of the tab bar itself: iOS adds it alone only to a ScrollView that
// is the first view of its tab, and here the ornament comes first.
export function ProfileScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const user = useAuthStore((state) => state.user);
  const language = useLanguageStore((state) => state.language);
  const signOut = useAuthStore((state) => state.signOut);

  const containerStyle = [styles.container, { paddingTop: insets.top }];
  const signOutIcon = <SignOutIcon size={ICON_SIZE} color={palette.cream50} />;
  const chevron = <ChevronRightIcon size={CHEVRON_SIZE} color={palette.inkMuted} />;
  const languageIcon = (
    <IconTile>
      <GlobeIcon size={ICON_SIZE} color={palette.forest600} />
    </IconTile>
  );
  const languageTrailing = (
    <>
      <Text style={styles.value}>{LANGUAGE_NAMES[language]}</Text>
      {chevron}
    </>
  );
  const passwordIcon = (
    <IconTile>
      <PadlockIcon size={ICON_SIZE} color={palette.forest600} />
    </IconTile>
  );

  return (
    <View style={containerStyle}>
      <Ornament size={ORNAMENT_SIZE} opacity={0.3} style={styles.ornament} />
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text accessibilityRole="header" style={styles.title}>
            {t("profile.title")}
          </Text>
          <Text numberOfLines={1} style={styles.email}>
            {user?.email}
          </Text>
        </View>

        <SettingsSection title={t("profile.language.title")}>
          <ListRow
            label={t("profile.language.appLanguage")}
            icon={languageIcon}
            trailing={languageTrailing}
            onPress={() => router.push("/language")}
          />
        </SettingsSection>

        <SettingsSection title={t("profile.security.title")}>
          <ListRow
            label={t("profile.security.changePassword")}
            icon={passwordIcon}
            trailing={chevron}
            onPress={() => router.push("/change-password")}
          />
        </SettingsSection>

        <SettingsSection title={t("profile.legal.title")}>
          <ListRow
            label={t("profile.legal.terms")}
            trailing={chevron}
            onPress={() => void openLegalDocument("terms")}
          />
          <ListRow
            label={t("profile.legal.privacy")}
            trailing={chevron}
            onPress={() => void openLegalDocument("privacy")}
          />
        </SettingsSection>

        <View style={styles.actions}>
          <Button variant="danger" label={t("profile.signOut")} icon={signOutIcon} onPress={() => void signOut()} />
          <TextButton
            variant="danger"
            label={t("profile.deleteAccount")}
            onPress={() => router.push("/delete-account")}
          />
        </View>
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
  content: {
    gap: spacing.xl,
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
  value: {
    fontSize: fontSizes.lg,
    color: palette.inkMuted,
  },
  actions: {
    gap: spacing.xs,
    paddingTop: spacing.xs,
  },
});
