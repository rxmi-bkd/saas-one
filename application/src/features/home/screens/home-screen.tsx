import { router, useIsFocused } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, type ScrollViewInstance, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/text";
import { EpisodeCard } from "@/features/home/components/episode-card";
import { ProphetStoryPath } from "@/features/home/components/prophet-story-path";
import { StatsBar } from "@/features/home/components/stats-bar";
import { type DrawnRange, type Frame, getDrawnRange, getStartingPlace } from "@/features/home/episode-path";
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

// The Prophet Stories one after the other, opened at the one in progress. Pressing an Episode opens its card.
// Every Prophet Story takes its full height, so that positions are exact, but only those near the screen are drawn.
// The ScrollView asks for the inset of the tab bar itself: iOS adds it alone only to a ScrollView that is the first
// view of its tab.
function Path({ prophetStories, progress }: PathProps) {
  const { t } = useTranslation();
  // Kept once the card is closed, so that its content does not vanish while it fades out.
  const [pressedEpisode, setPressedEpisode] = useState<PressedEpisode | null>(null);
  const [isCardVisible, setIsCardVisible] = useState(false);

  const lives = useHeldLives(progress.lives, useNow());
  const episodeStates = getEpisodeStates(prophetStories, progress.finishedEpisodes);

  // Read once: finishing an Episode does not move the path.
  const [startingPlace] = useState(() => getStartingPlace(prophetStories, episodeStates));
  const startIndex = startingPlace.prophetStoryIndex;
  const [drawnRange, setDrawnRange] = useState<DrawnRange>({ first: startIndex, last: startIndex });
  // Hidden until it is scrolled to its starting place, or the first Prophet Story would flash.
  const [isPlaced, setIsPlaced] = useState(false);
  const scrollViewRef = useRef<ScrollViewInstance>(null);
  const framesRef = useRef<Frame[]>([]);
  const scrollYRef = useRef(0);
  const screenHeightRef = useRef(0);

  function updateDrawnRange() {
    const range = getDrawnRange(framesRef.current, scrollYRef.current, screenHeightRef.current);
    if (range === null) return;
    setDrawnRange((drawn) => (drawn.first === range.first && drawn.last === range.last ? drawn : range));
  }

  function placeProphetStory(index: number, frame: Frame) {
    framesRef.current[index] = frame;
    if (index === startIndex && !isPlaced) {
      scrollYRef.current = Math.max(0, frame.y - spacing.xl + startingPlace.offset);
      scrollViewRef.current?.scrollTo({ y: scrollYRef.current, animated: false });
      setIsPlaced(true);
    }
    updateDrawnRange();
  }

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
        ref={scrollViewRef}
        onLayout={({ nativeEvent }) => {
          screenHeightRef.current = nativeEvent.layout.height;
          updateDrawnRange();
        }}
        onScroll={({ nativeEvent }) => {
          scrollYRef.current = nativeEvent.contentOffset.y;
          updateDrawnRange();
        }}
        scrollEventThrottle={16}
        style={{ opacity: isPlaced || prophetStories.length === 0 ? 1 : 0 }}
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
          <View key={prophetStory.id} onLayout={({ nativeEvent }) => placeProphetStory(index, nativeEvent.layout)}>
            <ProphetStoryPath
              prophetStory={prophetStory}
              index={index}
              episodeStates={episodeStates[prophetStory.id]}
              isDrawn={index >= drawnRange.first && index <= drawnRange.last}
              onEpisodePress={(episodeIndex) => openCard({ prophetStoryId: prophetStory.id, episodeIndex })}
            />
          </View>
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
