import { View } from "react-native";
import Svg, { Path } from "react-native-svg";

import { Ornament } from "@/components/ornament";
import { Text } from "@/components/text";
import { EpisodeButton } from "@/features/home/components/episode-button";
import { MAX_OFFSET, ROW_HEIGHT, getEpisodeOffsets, getFirstBend, getPathLine } from "@/features/home/episode-path";
import type { EpisodeState } from "@/features/prophet-stories/episode-states";
import type { ProphetStory } from "@/features/prophet-stories/models/prophet-story";
import { gradients, palette, radii, rings, spacing } from "@/theme";

type ProphetStoryPathProps = {
  prophetStory: ProphetStory;
  // The place of the Prophet Story on Home, from 0.
  index: number;
  // The state of each Episode, in order.
  episodeStates: readonly EpisodeState[];
  // Whether it is near enough to the screen to draw its Episodes. Their room is kept either way.
  isDrawn: boolean;
  onEpisodePress: (episodeIndex: number) => void;
};

const DOT_SIZE = 7;
const LINE_WIDTH = 2 * MAX_OFFSET + DOT_SIZE;
const ORNAMENT_SIZE = 224;

function Banner({ title }: { title: string }) {
  return (
    <View
      style={{
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.lg,
        borderRadius: radii["3xl"],
        backgroundImage: gradients.gold,
        ...rings.gold,
      }}
    >
      <Text variant="bannerTitle" accessibilityRole="header" style={{ textAlign: "center", color: palette.forest800 }}>
        {title}
      </Text>
    </View>
  );
}

function DottedLine({ offsets }: { offsets: readonly number[] }) {
  const height = offsets.length * ROW_HEIGHT;

  return (
    <Svg
      width={LINE_WIDTH}
      height={height}
      style={{ position: "absolute", top: 0, alignSelf: "center" }}
      pointerEvents="none"
    >
      <Path
        d={getPathLine(offsets, LINE_WIDTH / 2)}
        fill="none"
        stroke={palette.cream50}
        strokeOpacity={0.25}
        strokeWidth={DOT_SIZE}
        strokeLinecap="round"
        // Dashes of almost no length: their round caps make the dots.
        strokeDasharray="0.1 15"
      />
    </Svg>
  );
}

// A Prophet Story on Home: its banner, then its Episodes winding down along a dotted line.
export function ProphetStoryPath({
  prophetStory,
  index,
  episodeStates,
  isDrawn,
  onEpisodePress,
}: ProphetStoryPathProps) {
  const { title, episodes } = prophetStory;
  const offsets = getEpisodeOffsets(index, episodes.length);
  // On the side the path leaves free.
  const ornamentSide = getFirstBend(index) === "left" ? { right: -96 } : { left: -96 };

  return (
    <View style={{ gap: spacing.xl }}>
      {isDrawn ? (
        <Ornament size={ORNAMENT_SIZE} opacity={0.2} style={{ position: "absolute", top: 160, ...ornamentSide }} />
      ) : null}
      <Banner title={title} />
      <View style={{ height: episodes.length * ROW_HEIGHT }}>
        {isDrawn ? <DottedLine offsets={offsets} /> : null}
        {(isDrawn ? episodes : []).map((episode, episodeIndex) => (
          <View
            key={episodeIndex}
            style={{
              height: ROW_HEIGHT,
              alignItems: "center",
              justifyContent: "center",
              transform: [{ translateX: offsets[episodeIndex] }],
            }}
          >
            <EpisodeButton
              number={episodeIndex + 1}
              title={episode.title}
              state={episodeStates[episodeIndex]}
              onPress={() => onEpisodePress(episodeIndex)}
            />
          </View>
        ))}
      </View>
    </View>
  );
}
