import type { ReactNode } from "react";
import { ScrollView } from "react-native";

import { BackButton } from "@/components/back-button";
import { Button } from "@/components/button";
import { Text } from "@/components/text";
import { palette, spacing } from "@/theme";

import { OnboardingLayout } from "./onboarding-layout";

type OnboardingQuestionAction = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
};

type OnboardingQuestionLayoutProps = {
  title: string;
  action: OnboardingQuestionAction;
  // Drawn just above the action, and stays in place while the answers scroll.
  notice?: ReactNode;
  children: ReactNode;
};

export function OnboardingQuestionLayout({ title, action, notice, children }: OnboardingQuestionLayoutProps) {
  return (
    <OnboardingLayout>
      <BackButton />

      <Text variant="heading" accessibilityRole="header" style={{ marginTop: spacing.xl, color: palette.cream50 }}>
        {title}
      </Text>

      <ScrollView
        style={{ marginTop: spacing.md }}
        contentContainerStyle={{ paddingVertical: spacing.xl, gap: spacing.sm }}
      >
        {children}
      </ScrollView>

      {notice}

      <Button
        variant="gold"
        label={action.label}
        onPress={action.onPress}
        disabled={action.disabled}
        loading={action.loading}
      />
    </OnboardingLayout>
  );
}
