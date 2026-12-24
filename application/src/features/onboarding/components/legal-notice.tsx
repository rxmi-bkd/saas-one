import { Trans, useTranslation } from "react-i18next";

import { Text } from "@/components/text";
import { type LegalDocument, openLegalDocument } from "@/features/legal/open-legal-document";
import { palette, spacing, withOpacity } from "@/theme";
import { vibrateForButton } from "@/utils/vibrate";

const linkStyle = { color: palette.gold300 };

function openWithVibration(legalDocument: LegalDocument) {
  vibrateForButton();
  void openLegalDocument(legalDocument);
}

// What creating an account means, with a link to each legal document. The translation holds the whole sentence and
// marks where each link goes.
// The links are Texts with the "link" role inside one Text: React Native then exposes each of them to VoiceOver and
// TalkBack as its own element. Do not put an accessibilityLabel on the outer Text or wrap it in an accessible View,
// which could hide the links.
export function LegalNotice() {
  const { t } = useTranslation();

  const links = {
    terms: (
      <Text variant="emphasis" accessibilityRole="link" style={linkStyle} onPress={() => openWithVibration("terms")} />
    ),
    privacy: (
      <Text
        variant="emphasis"
        accessibilityRole="link"
        style={linkStyle}
        onPress={() => openWithVibration("privacy")}
      />
    ),
  };

  return (
    <Text
      variant="finePrint"
      style={{ marginVertical: spacing.md, textAlign: "center", color: withOpacity(palette.cream50, 0.85) }}
    >
      <Trans t={t} i18nKey="onboarding.onboardingSignUp.legalNotice" components={links} />
    </Text>
  );
}
