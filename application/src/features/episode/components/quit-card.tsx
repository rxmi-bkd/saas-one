import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { Button } from "@/components/button";
import { ModalCard } from "@/components/modal-card";
import { Text } from "@/components/text";
import { TextButton } from "@/components/text-button";
import { palette, spacing } from "@/theme";

type QuitCardProps = {
  visible: boolean;
  // Closes the card and stays in the Episode.
  onContinue: () => void;
  onQuit: () => void;
};

// Warns the User that quitting the Episode loses their progress in it, and lets them choose.
export function QuitCard({ visible, onContinue, onQuit }: QuitCardProps) {
  const { t } = useTranslation();

  return (
    <ModalCard visible={visible} onClose={onContinue}>
      <View style={{ gap: spacing.xl }}>
        <View style={{ gap: spacing.sm }}>
          <Text
            variant="cardTitle"
            accessibilityRole="header"
            style={{ textAlign: "center", color: palette.forest700 }}
          >
            {t("episode.quitCard.title")}
          </Text>
          <Text variant="cardBody" style={{ textAlign: "center", color: palette.ink }}>
            {t("episode.quitCard.explanation")}
          </Text>
        </View>
        <View style={{ gap: spacing.xs }}>
          <Button variant="gold" label={t("episode.quitCard.continue")} onPress={onContinue} />
          <TextButton variant="danger" label={t("episode.quitCard.quit")} onPress={onQuit} />
        </View>
      </View>
    </ModalCard>
  );
}
