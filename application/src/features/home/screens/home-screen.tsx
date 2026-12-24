import { router, useIsFocused } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/text";
import { EpisodeCard } from "@/features/home/components/episode-card";
import { ProphetStoryPath } from "@/features/home/components/prophet-story-path";
import { StatsBar } from "@/features/home/components/stats-bar";
import type { Progress } from "@/features/progress/models/progress";
import { useHeldLives } from "@/features/progress/use-held-lives";
import { ProphetStoriesStatus } from "@/features/prophet-stories/components/prophet-stories-status";
import { getEpisodeStates } from "@/features/prophet-stories/episode-states";
import type { ProphetStory } from "@/features/prophet-stories/models/prophet-story";
import { useProphetStoriesWithProgress } from "@/features/prophet-stories/use-prophet-stories-with-progress";
import { useNow } from "@/hooks/use-now";
import { gradients, palette, spacing } from "@/theme";

type PressedEpisode = {
  prophetStoryId: string;
  episodeIndex: number;
};

type PathProps = {
  prophetStories: ProphetStory[];
  progress: Progress;
};

const FADE_HEIGHT = 24;

// The Prophet Stories one after the other. Pressing an Episode opens its card.
// The ScrollView asks for the inset of the tab bar itself: iOS adds it alone only to a ScrollView that is the first
// view of its tab.
function Path({ prophetStories, progress }: PathProps) {
  const { t } = useTranslation();
  // Kept once the card is closed, so that its content does not vanish while it fades out.
  const [pressedEpisode, setPressedEpisode] = useState<PressedEpisode | null>(null);
  const [isCardVisible, setIsCardVisible] = useState(false);

  const lives = useHeldLives(progress.lives, useNow());
  const episodeStates = getEpisodeStates(prophetStories, progress.finishedEpisodes);

  function openCard(episode: PressedEpisode) {
    setPressedEpisode(episode);
    setIsCardVisible(true);
  }

  // `navigate` opens the Episode once, even when the button is pressed twice.
  function start({ prophetStoryId, episodeIndex }: PressedEpisode) {
    setIsCardVisible(false);
    router.navigate({
      pathname: "/episodes/[prophetStoryId]/[episodeNumber]",
      params: { prophetStoryId, episodeNumber: episodeIndex + 1 },
    });
  }

  function renderCard({ prophetStoryId, episodeIndex }: PressedEpisode) {
    const prophetStory = prophetStories.find(({ id }) => id === prophetStoryId);
    const episode = prophetStory?.episodes[episodeIndex];
    if (episode === undefined) return null;

    return (
      <EpisodeCard
        visible={isCardVisible}
        episode={episode}
        state={episodeStates[prophetStoryId][episodeIndex]}
        lives={lives}
        onStart={() => start({ prophetStoryId, episodeIndex })}
        onClose={() => setIsCardVisible(false)}
      />
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          gap: spacing["3xl"],
          paddingTop: spacing.xl,
          paddingHorizontal: spacing.lg,
          paddingBottom: spacing["3xl"],
        }}
      >
        {prophetStories.map((prophetStory, index) => (
          <ProphetStoryPath
            key={prophetStory.id}
            prophetStory={prophetStory}
            index={index}
            episodeStates={episodeStates[prophetStory.id]}
            onEpisodePress={(episodeIndex) => openCard({ prophetStoryId: prophetStory.id, episodeIndex })}
          />
        ))}
        {prophetStories.length === 0 ? (
          <Text variant="body" style={{ textAlign: "center", color: palette.cream50 }}>
            {t("home.empty")}
          </Text>
        ) : null}
      </ScrollView>
      <View
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          left: 0,
          height: FADE_HEIGHT,
          backgroundImage: gradients.forestFade,
          pointerEvents: "none",
        }}
      />
      {pressedEpisode !== null ? renderCard(pressedEpisode) : null}
    </View>
  );
}

// The Home tab: the User's Streak and Lives, then the Prophet Stories and their Episodes, on a winding path.
// Tabs stay mounted when left, so the status bar follows the focus: light on Home, dark on the cream screens. Dark is
// set explicitly because Android's default is light once another style has been applied.
export function HomeScreen() {
  const isFocused = useIsFocused();
  const insets = useSafeAreaInsets();
  const { data, status } = useProphetStoriesWithProgress();

  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: palette.forest600 }}>
      <StatusBar style={isFocused ? "light" : "dark"} />
      {data !== undefined ? <StatsBar progress={data.progress} /> : null}
      {/* The gradient starts below the bar, on the color of the fade over the path, so that no edge shows there. */}
      <View style={{ flex: 1, backgroundImage: gradients.forest }}>
        {data !== undefined ? (
          <Path prophetStories={data.prophetStories} progress={data.progress} />
        ) : (
          <ProphetStoriesStatus {...status} />
        )}
      </View>
    </View>
  );
}
