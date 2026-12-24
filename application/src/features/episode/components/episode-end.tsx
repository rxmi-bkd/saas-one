import type { ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { Ornament } from "@/components/ornament";
import { Text } from "@/components/text";
import { FirstRead } from "@/features/episode/components/first-read";
import { palette, spacing, withOpacity } from "@/theme";

type EpisodeEndProps = {
  // The emblem on its medallion.
  medallion: ReactNode;
  title: string;
  text: string;
  actionLabel: string;
  onAction: () => void;
  // What the User gets out of the Episode, below the text.
  children: ReactNode;
};

const MAX_TEXT_WIDTH = 300;

// The page an Episode ends on, complete or out of Lives: a medallion, what happened, and a button pinned to the bottom.
export function EpisodeEnd({ medallion, title, text, actionLabel, onAction, children }: EpisodeEndProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, overflow: "hidden", paddingTop: insets.top }}>
      <Ornament
        size={256}
        color={palette.gold300}
        opacity={0.15}
        style={{ position: "absolute", top: -64, left: -80 }}
      />
      <Ornament
        size={288}
        color={palette.gold300}
        opacity={0.15}
        style={{ position: "absolute", right: -96, bottom: 160 }}
      />
      <ScrollView
        alwaysBounceVertical={false}
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: "center",
          justifyContent: "center",
          gap: spacing["2xl"],
          padding: spacing.xl,
        }}
      >
        {medallion}
        <View style={{ alignItems: "center", gap: spacing.sm }}>
          <FirstRead isHeader>
            <Text variant="title" style={{ textAlign: "center", color: palette.cream50 }}>
              {title}
            </Text>
          </FirstRead>
          <Text
            variant="cardBody"
            style={{ maxWidth: MAX_TEXT_WIDTH, textAlign: "center", color: withOpacity(palette.cream50, 0.75) }}
          >
            {text}
          </Text>
        </View>
        {children}
      </ScrollView>
      <View style={{ paddingHorizontal: spacing.xl, paddingBottom: insets.bottom + spacing.sm }}>
        <Button variant="gold" label={actionLabel} onPress={onAction} />
      </View>
    </View>
  );
}
