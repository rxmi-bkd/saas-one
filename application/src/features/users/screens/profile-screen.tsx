import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { ScrollView, View, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { Icon } from "@/components/icon";
import { ListRow } from "@/components/list-row";
import { Ornament } from "@/components/ornament";
import { Text } from "@/components/text";
import { useAuthStore } from "@/features/auth/auth-store";
import { useLanguageStore } from "@/features/internationalization/language-store";
import { LANGUAGE_NAMES } from "@/features/internationalization/languages";
import { openLegalDocument } from "@/features/legal/open-legal-document";
import { IconTile } from "@/features/users/components/icon-tile";
import { SettingsSection } from "@/features/users/components/settings-section";
import { TextButton } from "@/features/users/components/text-button";
import { useCurrentUser } from "@/features/users/use-current-user";
import { gradients, palette, spacing } from "@/theme";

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
  const { data: user } = useCurrentUser();
  const language = useLanguageStore((state) => state.language);
  const signOut = useAuthStore((state) => state.signOut);

  const containerStyle: ViewStyle = {
    flex: 1,
    overflow: "hidden",
    paddingTop: insets.top,
    backgroundImage: gradients.cream,
  };
  const signOutIcon = <Icon name="signOut" size={ICON_SIZE} color={palette.cream50} />;
  const chevron = <Icon name="chevronRight" size={CHEVRON_SIZE} color={palette.inkMuted} />;
  const languageIcon = (
    <IconTile>
      <Icon name="globe" size={ICON_SIZE} color={palette.forest600} />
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
      <Icon name="padlock" size={ICON_SIZE} color={palette.forest600} />
    </IconTile>
  );

  return (
    <View style={containerStyle}>
      <Ornament size={ORNAMENT_SIZE} opacity={0.3} style={{ position: "absolute", top: -80, right: -96 }} />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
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
