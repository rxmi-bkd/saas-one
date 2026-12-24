import { Stack, router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { View } from "react-native";
import { useStore } from "zustand";

import { EpisodeComplete } from "@/features/episode/components/episode-complete";
import { OngoingEpisode } from "@/features/episode/components/ongoing-episode";
import { OutOfLives } from "@/features/episode/components/out-of-lives";
import {
  type EpisodeRun,
  type EpisodeRunStore,
  type EpisodeToStart,
  startEpisode,
} from "@/features/episode/episode-run";
import type { HeldLives } from "@/features/progress/lives";
import type { Lives } from "@/features/progress/models/progress";
import { useHeldLives } from "@/features/progress/use-held-lives";
import { ProphetStoriesStatus } from "@/features/prophet-stories/components/prophet-stories-status";
import { useProphetStoriesWithProgress } from "@/features/prophet-stories/use-prophet-stories-with-progress";
import { useNow } from "@/hooks/use-now";
import { gradients } from "@/theme";

// Spelled out rather than taken from the route: the types of the routes are generated, and git ignores them.
type EpisodeParams = {
  prophetStoryId: string;
  episodeNumber: string;
};

// Closes the Episode, back to the Home already open below it.
function goHome() {
  router.dismissTo("/");
}

function GoHome() {
  useFocusEffect(goHome);
  return null;
}

function renderPage(run: EpisodeRun, lives: HeldLives) {
  switch (run.status) {
    case "ongoing":
      return <OngoingEpisode run={run} lives={lives.count} onQuit={goHome} />;
    case "complete":
      return <EpisodeComplete run={run} lives={lives} onContinue={goHome} />;
    case "outOfLives":
      return <OutOfLives lives={lives} onLeave={goHome} />;
  }
}

type EpisodeRunPagesProps = {
  episodeRun: EpisodeRunStore;
  lives: Lives;
};

function EpisodeRunPages({ episodeRun, lives }: EpisodeRunPagesProps) {
  const run = useStore(episodeRun);
  const heldLives = useHeldLives(lives, useNow());

  return (
    <>
      {/* The iOS back swipe would leave the Episode without the confirmation that quitting asks for. */}
      <Stack.Screen options={{ gestureEnabled: run.status !== "ongoing" }} />
      {renderPage(run, heldLives)}
    </>
  );
}

// Starts the Episode when it opens, and keeps that run until it closes: what changes meanwhile, such as the progress
// that finishing the Episode makes or the Lives lost in it, does not start it again.
function StartedEpisode(episodeToStart: EpisodeToStart) {
  const [episodeRun] = useState(() => startEpisode(episodeToStart));

  return episodeRun === null ? (
    <GoHome />
  ) : (
    <EpisodeRunPages episodeRun={episodeRun} lives={episodeToStart.progress.lives} />
  );
}

// An Episode from its first Step to its end. All of it is one route, so going back never returns into a finished Episode.
export function EpisodeScreen() {
  const { prophetStoryId, episodeNumber } = useLocalSearchParams<EpisodeParams>();
  const { data, status } = useProphetStoriesWithProgress();

  return (
    <View style={{ flex: 1, backgroundImage: gradients.forest }}>
      <StatusBar style="light" />
      {data !== undefined ? (
        <StartedEpisode
          // A link to another Episode followed from this one opens in the same screen.
          key={`${prophetStoryId}/${episodeNumber}`}
          {...data}
          prophetStoryId={prophetStoryId}
          episodeIndex={Number(episodeNumber) - 1}
        />
      ) : (
        <ProphetStoriesStatus {...status} />
      )}
    </View>
  );
}
