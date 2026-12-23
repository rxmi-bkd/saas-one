import { useTranslation } from "react-i18next";
import { StyleSheet, View, useWindowDimensions } from "react-native";

import { Button } from "@/components/button";
import { Logo } from "@/components/logo";
import { Ornament } from "@/components/ornament";
import { Text } from "@/components/text";
import { TextLink } from "@/components/text-link";
import { OnboardingLayout } from "@/features/onboarding/components/onboarding-layout";
import { goToNextStep } from "@/features/onboarding/onboarding-journey";
import { palette, spacing, withOpacity } from "@/theme";

// The emblem is a fraction of the screen width, capped by a fraction of its height so it shrinks on short screens.
const EMBLEM_WIDTH_RATIO = 0.7;
const EMBLEM_HEIGHT_RATIO = 0.3;

// The logo's share of the emblem's size.
const LOGO_RATIO = 0.4;

const GLOW = `radial-gradient(circle closest-side, ${withOpacity(palette.gold400, 0.2)}, ${withOpacity(palette.gold400, 0)})`;

function Emblem() {
  const { width, height } = useWindowDimensions();
  const size = Math.min(width * EMBLEM_WIDTH_RATIO, height * EMBLEM_HEIGHT_RATIO);

  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Ornament size={size} opacity={0.25} style={{ position: "absolute" }} />
      <View style={[StyleSheet.absoluteFill, { backgroundImage: GLOW }]} />
      <Logo size={size * LOGO_RATIO} />
    </View>
  );
}

function Welcome() {
  const { t } = useTranslation();
  return (
    <Text variant="display" style={{ marginTop: spacing.xl, textAlign: "center", color: palette.cream50 }}>
      {t("onboarding.welcome.welcome")}
    </Text>
  );
}

// One link rather than a link inside a sentence: the whole line is easy to tap, and it still wraps with large text.
function AlreadyHaveAnAccount() {
  const { t } = useTranslation();

  return (
    <TextLink href="/sign-in" align="center">
      <Text variant="callout" style={{ textAlign: "center", color: withOpacity(palette.cream50, 0.75) }}>
        {t("onboarding.welcome.alreadyHaveAccount")}{" "}
        <Text variant="emphasis" style={{ color: palette.gold300 }}>
          {t("onboarding.welcome.signIn")}
        </Text>
      </Text>
    </TextLink>
  );
}

export function WelcomeScreen() {
  const { t } = useTranslation();

  return (
    <OnboardingLayout>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Emblem />
        <Welcome />
      </View>

      <View style={{ gap: spacing.lg }}>
        <Button variant="gold" label={t("onboarding.welcome.getStarted")} onPress={() => goToNextStep("welcome")} />
        <AlreadyHaveAnAccount />
      </View>
    </OnboardingLayout>
  );
}
