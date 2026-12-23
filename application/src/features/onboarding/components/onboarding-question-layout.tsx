import type { ReactNode } from "react";
import { ScrollView, View, type ViewStyle } from "react-native";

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

const answersStyle: ViewStyle = { paddingVertical: spacing.xl, gap: spacing.sm };

type OnboardingQuestionLayoutProps = {
  title: string;
  action: OnboardingQuestionAction;
  // Drawn just above the action, and stays in place while the answers scroll.
  notice?: ReactNode;
  // The answers are fields. The title, notice and action then scroll with them, because on a small phone or with large
  // text they would leave no room for the fields above the keyboard.
  isForm?: boolean;
  children: ReactNode;
};

export function OnboardingQuestionLayout({
  title,
  action,
  notice,
  isForm = false,
  children,
}: OnboardingQuestionLayoutProps) {
  // Either way, the answers take the free height, so the action rests at the bottom of the page.
  const answers = isForm ? (
    <View style={{ flexGrow: 1, marginTop: spacing.md, ...answersStyle }}>{children}</View>
  ) : (
    <ScrollView style={{ marginTop: spacing.md }} contentContainerStyle={answersStyle}>
      {children}
    </ScrollView>
  );

  return (
    <OnboardingLayout isForm={isForm}>
      <Text variant="heading" accessibilityRole="header" style={{ marginTop: spacing.xl, color: palette.cream50 }}>
        {title}
      </Text>

      {answers}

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
