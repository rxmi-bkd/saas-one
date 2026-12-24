import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View, type ViewStyle } from "react-native";

import { Icon } from "@/components/icon";
import { Halo } from "@/features/home/components/halo";
import { PlayIcon } from "@/features/home/components/play-icon";
import type { EpisodeState } from "@/features/prophet-stories/episode-states";
import { gradients, palette, radii, shadows, withOpacity } from "@/theme";

type EpisodeButtonProps = {
  // The place of the Episode in its Prophet Story, from 1.
  number: number;
  title: string;
  state: EpisodeState;
  onPress: () => void;
};

const ICON_SIZE = 36;

const medallionRing: ViewStyle = {
  outlineWidth: 2,
  outlineOffset: 3,
  outlineColor: withOpacity(palette.gold200, 0.7),
};

const stateStyles: Record<EpisodeState, ViewStyle> = {
  done: {
    width: 70,
    height: 70,
    backgroundImage: gradients.goldDeep,
    boxShadow: shadows.goldRelief,
    ...medallionRing,
  },
  current: {
    width: 80,
    height: 80,
    backgroundImage: gradients.goldBright,
    boxShadow: shadows.goldReliefGlowing,
    ...medallionRing,
  },
  locked: {
    width: 70,
    height: 70,
    borderWidth: 1,
    borderColor: withOpacity(palette.cream50, 0.15),
    backgroundColor: palette.forest900,
    boxShadow: shadows.forestRelief,
  },
};

const stateIcons: Record<EpisodeState, ReactNode> = {
  done: <Icon name="check" size={ICON_SIZE} color={palette.forest800} />,
  current: <PlayIcon size={ICON_SIZE} color={palette.forest800} />,
  locked: <Icon name="padlock" size={ICON_SIZE} color={palette.forestMuted} />,
};

// An Episode on the path: a gold medallion once it is open, dark green while it is locked. A locked one can be pressed
// too, to learn how to unlock it.
export function EpisodeButton({ number, title, state, onPress }: EpisodeButtonProps) {
  const { t } = useTranslation();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t(`home.episode.${state}`, { number, title })}
      onPress={onPress}
      style={({ pressed }) => [
        { alignItems: "center", justifyContent: "center", borderRadius: radii.full },
        stateStyles[state],
        pressed && { transform: [{ translateY: 2 }] },
      ]}
    >
      {({ pressed }) => (
        <>
          {state === "current" ? <Halo /> : null}
          {stateIcons[state]}
          {/* Darkens the medallion: dimming it would let the dotted line show through. */}
          {pressed ? (
            <View
              style={[
                StyleSheet.absoluteFill,
                { borderRadius: radii.full, backgroundColor: withOpacity(palette.black, 0.2) },
              ]}
            />
          ) : null}
        </>
      )}
    </Pressable>
  );
}
