import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { ScrollView, View, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { ListRow } from "@/components/list-row";
import { Ornament } from "@/components/ornament";
import { Text } from "@/components/text";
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
import { gradients, palette, spacing } from "@/theme";

const ORNAMENT_SIZE = 256;
const ICON_SIZE = 20;
const CHEVRON_SIZE = 16;

// The Profile tab: the User's email, their settings in sections, then Sign out and Delete account.
// The Legal rows open their document in the in-app browser.
// The tab bar below already covers the bottom safe area.
export function ProfileScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const user = useAuthStore((state) => state.user);
  const language = useLanguageStore((state) => state.language);
  const signOut = useAuthStore((state) => state.signOut);

  const containerStyle: ViewStyle = {
    flex: 1,
    overflow: "hidden",
    paddingTop: insets.top,
    backgroundImage: gradients.cream,
  };
  const signOutIcon = <SignOutIcon size={ICON_SIZE} color={palette.cream50} />;
  const chevron = <ChevronRightIcon size={CHEVRON_SIZE} color={palette.inkMuted} />;
  const languageIcon = (
    <IconTile>
      <GlobeIcon size={ICON_SIZE} color={palette.forest600} />
    </IconTile>
  );
  const languageTrailing = (
    <>
      <Text variant="body" style={{ color: palette.inkMuted }}>
        {LANGUAGE_NAMES[language]}
      </Text>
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
      <Ornament size={ORNAMENT_SIZE} opacity={0.3} style={{ position: "absolute", top: -80, right: -96 }} />
      <ScrollView
        contentContainerStyle={{
          gap: spacing.xl,
          paddingHorizontal: spacing.lg,
          paddingTop: spacing.md,
          paddingBottom: spacing.xl,
        }}
      >
        <View style={{ gap: spacing["2xs"] }}>
          <Text variant="title" accessibilityRole="header" style={{ color: palette.forest700 }}>
            {t("profile.title")}
          </Text>
          <Text variant="body" numberOfLines={1} style={{ color: palette.inkMuted }}>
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

        <View style={{ gap: spacing.xs, paddingTop: spacing.xs }}>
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
