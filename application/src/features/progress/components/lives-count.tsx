import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { Text } from "@/components/text";
import { HeartIcon } from "@/features/progress/components/heart-icon";
import { MAX_LIVES } from "@/features/progress/models/progress";
import { type TextVariant, palette, spacing } from "@/theme";

type LivesCountProps = {
  // The Lives held now.
  count: number;
  // "sm" is for the header of an Episode, "md" for the top of Home.
  size: "sm" | "md";
  maxFontSizeMultiplier?: number;
};

const sizes: Record<LivesCountProps["size"], { icon: number; text: TextVariant }> = {
  sm: { icon: 20, text: "counter" },
  md: { icon: 24, text: "bodyBold" },
};

// A heart with the number of Lives beside it.
export function LivesCount({ count, size, maxFontSizeMultiplier }: LivesCountProps) {
  const { t } = useTranslation();
  const { icon, text } = sizes[size];

  return (
    <View
      accessible
      accessibilityLabel={t("lives.held", { held: count, max: MAX_LIVES })}
      style={{ flexDirection: "row", alignItems: "center", gap: spacing["2xs"] }}
    >
      <HeartIcon variant="filled" size={icon} color={palette.danger400} />
      <Text variant={text} maxFontSizeMultiplier={maxFontSizeMultiplier} style={{ color: palette.danger400 }}>
        {count}
      </Text>
    </View>
  );
}
