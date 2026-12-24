import { queryClient } from "@/api/query-client";
import { useAuthStore } from "@/features/auth/auth-store";
import { progressQuery } from "@/features/progress/progress-query";
import { getEpisodeStates } from "@/features/prophet-stories/episode-states";
import { prophetStoriesQuery } from "@/features/prophet-stories/prophet-stories-query";
import { fakeNetwork } from "@/testing/fake-network";

import { type EpisodeRunStore, startEpisode } from "./episode-run";
import { getOptionMarks } from "./option-marks";

const CURRENT_USER = "/api/v1/mobile/users/me";

const amina = {
  id: "7f1c",
  email: "amina@example.com",
  role: "USER",
  createdAt: "2026-01-05T10:00:00Z",
  enabled: true,
};

// Opens an Episode of Adam as its screen does, once everything is loaded.
async function openEpisode(episodeIndex: number, prophetStoryId = "adam") {
  const prophetStories = await queryClient.query(prophetStoriesQuery);
  const progress = await queryClient.query(progressQuery);
  return startEpisode({ prophetStories, progress, prophetStoryId, episodeIndex });
}

async function startAdam(episodeIndex: number): Promise<EpisodeRunStore> {
  const episodeRun = await openEpisode(episodeIndex);
  if (episodeRun === null) throw new Error("The Episode was expected to start");
  return episodeRun;
}

function currentStep(episodeRun: EpisodeRunStore) {
  const { episode, stepIndex } = episodeRun.getState();
  return episode.steps[stepIndex];
}

function goOn(episodeRun: EpisodeRunStore) {
  const { stepIndex, continueFrom } = episodeRun.getState();
  continueFrom(stepIndex);
}

function pressOption(episodeRun: EpisodeRunStore, optionIndex: number) {
  episodeRun.getState().pressOption(optionIndex);
}

// What the options of the current Interaction look like, in order.
function optionMarks(episodeRun: EpisodeRunStore) {
  const step = currentStep(episodeRun);
  if (step.kind !== "interaction") throw new Error("The current Step was expected to be an Interaction");
  const { answer, result } = episodeRun.getState();
  return getOptionMarks(step, answer, result);
}

// The first Episode of Adam: its Interactions are the third and the fifth of its six Steps.
function goToFirstInteraction(episodeRun: EpisodeRunStore) {
  goOn(episodeRun);
  goOn(episodeRun);
}

function goThroughFirstEpisode(episodeRun: EpisodeRunStore, [first, second]: [number, number]) {
  goToFirstInteraction(episodeRun);
  pressOption(episodeRun, first);
  goOn(episodeRun);
  goOn(episodeRun);
  pressOption(episodeRun, second);
  goOn(episodeRun);
  goOn(episodeRun);
}

// The states of the Episodes of Adam, as Home shows them.
async function adamOnHome() {
  const prophetStories = await queryClient.query(prophetStoriesQuery);
  const { finishedEpisodes } = await queryClient.query(progressQuery);
  return getEpisodeStates(prophetStories, finishedEpisodes).adam;
}

beforeEach(() => {
  fakeNetwork.respond("GET", CURRENT_USER, { status: 200, json: amina });
});

test("an Episode starts from its first Step and goes on to the next one", async () => {
  const episodeRun = await startAdam(0);

  expect(episodeRun.getState()).toMatchObject({ status: "ongoing", stepIndex: 0 });
  expect(currentStep(episodeRun)).toMatchObject({ kind: "narration" });

  goOn(episodeRun);

  expect(episodeRun.getState().stepIndex).toBe(1);
});

test("a second press on Continue, before the next Step shows, skips nothing", async () => {
  const episodeRun = await startAdam(0);
  const { stepIndex, continueFrom } = episodeRun.getState();

  continueFrom(stepIndex);
  continueFrom(stepIndex);

  expect(episodeRun.getState().stepIndex).toBe(1);
});

test("an Interaction waits for an answer", async () => {
  const episodeRun = await startAdam(0);
  goToFirstInteraction(episodeRun);

  goOn(episodeRun);

  expect(episodeRun.getState()).toMatchObject({ stepIndex: 2, result: null });
  expect(optionMarks(episodeRun)).toEqual(["none", "none", "none"]);
});

test("pressing the right option marks it and counts a right answer", async () => {
  const episodeRun = await startAdam(0);
  goToFirstInteraction(episodeRun);

  pressOption(episodeRun, 0);

  expect(episodeRun.getState()).toMatchObject({ stepIndex: 2, result: "right", rightAnswerCount: 1 });
  expect(optionMarks(episodeRun)).toEqual(["right", "none", "none"]);
});

test("pressing a wrong option marks it and shows the right one", async () => {
  const episodeRun = await startAdam(0);
  goToFirstInteraction(episodeRun);

  pressOption(episodeRun, 2);

  expect(episodeRun.getState()).toMatchObject({ result: "wrong", rightAnswerCount: 0 });
  expect(optionMarks(episodeRun)).toEqual(["right", "none", "wrong"]);
});

test("an answer is checked once: pressing another option changes nothing", async () => {
  const episodeRun = await startAdam(0);
  goToFirstInteraction(episodeRun);
  pressOption(episodeRun, 2);

  pressOption(episodeRun, 0);

  expect(episodeRun.getState()).toMatchObject({ result: "wrong", rightAnswerCount: 0 });
  expect(optionMarks(episodeRun)).toEqual(["right", "none", "wrong"]);
});

test("the next Interaction starts without an answer", async () => {
  const episodeRun = await startAdam(0);
  goToFirstInteraction(episodeRun);
  pressOption(episodeRun, 0);

  goOn(episodeRun);
  goOn(episodeRun);

  expect(episodeRun.getState()).toMatchObject({ stepIndex: 4, result: null, rightAnswerCount: 1 });
  expect(optionMarks(episodeRun)).toEqual(["none", "none", "none"]);
});

test("finishing the Lesson completes the Episode and unlocks the next one", async () => {
  const episodeRun = await startAdam(0);

  goThroughFirstEpisode(episodeRun, [0, 0]);

  expect(episodeRun.getState()).toMatchObject({ status: "complete", rightAnswerCount: 1, interactionCount: 2 });
  expect(await adamOnHome()).toEqual(["done", "current", "locked", "locked"]);
});

test("an Episode left before the end unlocks nothing and starts again from its first Step", async () => {
  const leftRun = await startAdam(0);
  goToFirstInteraction(leftRun);
  pressOption(leftRun, 0);

  const episodeRun = await startAdam(0);

  expect(episodeRun.getState()).toMatchObject({ stepIndex: 0, result: null, rightAnswerCount: 0 });
  expect(await adamOnHome()).toEqual(["current", "locked", "locked", "locked"]);
});

test("going through a done Episode again starts from its first Step and locks nothing", async () => {
  goThroughFirstEpisode(await startAdam(0), [0, 1]);
  const secondEpisode = await startAdam(1);
  goOn(secondEpisode);
  pressOption(secondEpisode, 1);
  goOn(secondEpisode);
  goOn(secondEpisode);
  goOn(secondEpisode);
  pressOption(secondEpisode, 1);
  goOn(secondEpisode);
  goOn(secondEpisode);
  expect(await adamOnHome()).toEqual(["done", "done", "current", "locked"]);

  const again = await startAdam(0);
  expect(again.getState()).toMatchObject({ status: "ongoing", stepIndex: 0, rightAnswerCount: 0 });
  goThroughFirstEpisode(again, [1, 0]);

  expect(again.getState()).toMatchObject({ status: "complete", rightAnswerCount: 0 });
  expect(await adamOnHome()).toEqual(["done", "done", "current", "locked"]);
});

test("a locked Episode does not start", async () => {
  expect(await openEpisode(1)).toBeNull();
});

test.each([
  ["an Episode after the last one", "adam", 4],
  ["an Episode whose number is not a number", "adam", NaN],
  ["a Prophet Story that does not exist", "nobody", 0],
])("%s does not start", async (_, prophetStoryId, episodeIndex) => {
  expect(await openEpisode(episodeIndex, prophetStoryId)).toBeNull();
});

test("signing out forgets the progress, and the next User starts afresh", async () => {
  goThroughFirstEpisode(await startAdam(0), [0, 1]);

  await useAuthStore.getState().signOut();

  expect(await adamOnHome()).toEqual(["current", "locked", "locked", "locked"]);
});
