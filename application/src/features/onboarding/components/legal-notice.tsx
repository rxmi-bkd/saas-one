import { Trans, useTranslation } from "react-i18next";
import { StyleSheet, Text } from "react-native";

import { openLegalDocument } from "@/features/legal/open-legal-document";
import { fontSizes, fontWeights, lineHeights, palette, spacing, withOpacity } from "@/shared/theme";

// What creating an account means, with a link to each legal document. The translation holds the whole sentence and
// marks where each link goes.
// The links are Texts with the "link" role inside one Text: React Native then exposes each of them to VoiceOver and
// TalkBack as its own element. Do not put an accessibilityLabel on the outer Text or wrap it in an accessible View,
// which could hide the links.
export function LegalNotice() {
  const { t } = useTranslation();

  const links = {
    terms: <Text accessibilityRole="link" style={styles.link} onPress={() => void openLegalDocument("terms")} />,
    privacy: <Text accessibilityRole="link" style={styles.link} onPress={() => void openLegalDocument("privacy")} />,
  };

  return (
    <Text style={styles.notice}>
      <Trans t={t} i18nKey="onboarding.onboardingSignUp.legalNotice" components={links} />
    </Text>
  );
}

const styles = StyleSheet.create({
  notice: {
    marginVertical: spacing.md,
    textAlign: "center",
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.base,
    color: withOpacity(palette.cream50, 0.85),
  },
  link: {
    fontWeight: fontWeights.semibold,
    textDecorationLine: "underline",
    color: palette.gold300,
  },
});
