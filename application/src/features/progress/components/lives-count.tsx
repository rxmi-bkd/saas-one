import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { HeartIcon } from "@/components/heart-icon";
import { Text } from "@/components/text";
import { MAX_LIVES } from "@/features/progress/models/progress";
import { type TextVariant, palette, spacing } from "@/theme";

type LivesCountProps = {
  // The Lives held now.
  count: number;
  // "sm" is for the header of an Episode, "md" for the top of Home.
  size: "sm" | "md";
  maxFontSizeMultiplier?: number;
};

const sizes: Record<LivesCountProps["size"], { icon: number; gap: number; text: TextVariant }> = {
  sm: { icon: 20, gap: spacing["2xs"], text: "counter" },
  md: { icon: 24, gap: spacing.xs, text: "bodyBold" },
};

// A heart with the number of Lives beside it.
export function LivesCount({ count, size, maxFontSizeMultiplier }: LivesCountProps) {
  const { t } = useTranslation();
  const { icon, gap, text } = sizes[size];

  return (
    <View
      accessible
      accessibilityLabel={t("lives.held", { held: count, max: MAX_LIVES })}
      style={{ flexDirection: "row", alignItems: "center", gap }}
    >
      <HeartIcon variant="filled" size={icon} color={palette.danger400} />
      <Text variant={text} maxFontSizeMultiplier={maxFontSizeMultiplier} style={{ color: palette.danger400 }}>
        {count}
      </Text>
    </View>
  );
}
