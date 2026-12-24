import { queryClient } from "@/api/query-client";
import { progressQuery } from "@/features/progress/progress-query";
import { prophetStoriesQuery } from "@/features/prophet-stories/prophet-stories-query";
import { fakeNetwork } from "@/testing/fake-network";

import { type EpisodeRunStore, startEpisode } from "./episode-run";
import { getEventPlaces } from "./event-places";
import { getOptionMarks } from "./option-marks";

async function startAdam(episodeIndex: number): Promise<EpisodeRunStore> {
  const prophetStories = await queryClient.query(prophetStoriesQuery("fr"));
  const progress = await queryClient.query(progressQuery);
  const episodeRun = startEpisode({ prophetStories, progress, prophetStoryId: "adam", episodeIndex });
  if (episodeRun === null) throw new Error("The Episode was expected to start");
  return episodeRun;
}

function goOn(episodeRun: EpisodeRunStore) {
  const { stepIndex, continueFrom } = episodeRun.getState();
  continueFrom(stepIndex);
}

function press(episodeRun: EpisodeRunStore, ...optionIndexes: number[]) {
  for (const optionIndex of optionIndexes) episodeRun.getState().pressOption(optionIndex);
}

// Goes to the end of an Episode, pressing these options in its Interactions, which are at these Steps.
function finish(episodeRun: EpisodeRunStore, answers: Record<number, number>) {
  while (episodeRun.getState().status === "ongoing") {
    const answer = answers[episodeRun.getState().stepIndex];
    if (answer !== undefined) press(episodeRun, answer);
    goOn(episodeRun);
  }
}

// The chronology of Adam is the fifth Step of the third Episode, after a choice answered right here.
// Its events happen in this order: the second one shown, the third one, then the first one.
async function goToChronology(): Promise<EpisodeRunStore> {
  finish(await startAdam(0), { 2: 0, 4: 1 });
  finish(await startAdam(1), { 1: 1, 4: 1 });

  const episodeRun = await startAdam(2);
  goOn(episodeRun);
  goOn(episodeRun);
  press(episodeRun, 1);
  goOn(episodeRun);
  goOn(episodeRun);
  return episodeRun;
}

// What the User sees on each event, in the order shown: its number, its color and its right place.
function events(episodeRun: EpisodeRunStore) {
  const { episode, stepIndex, answer, result } = episodeRun.getState();
  const step = episode.steps[stepIndex];
  if (step.kind !== "interaction" || step.mechanism !== "chronology") throw new Error("Expected a chronology");

  const marks = getOptionMarks(step, answer, result);
  return getEventPlaces(step, answer, result).map(({ place, rightPlace }, index) => [place, marks[index], rightPlace]);
}

beforeEach(() => {
  fakeNetwork.respond("GET", "/api/v1/mobile/users/me", {
    status: 200,
    json: { id: "7f1c", email: "amina@example.com", role: "USER", createdAt: "2026-01-05T10:00:00Z", enabled: true },
  });
});

test("each event pressed takes the next number, and nothing is checked before the last one", async () => {
  const episodeRun = await goToChronology();
  expect(events(episodeRun)).toEqual([
    [null, "none", null],
    [null, "none", null],
    [null, "none", null],
  ]);

  press(episodeRun, 2, 0);

  expect(events(episodeRun)).toEqual([
    [2, "picked", null],
    [null, "none", null],
    [1, "picked", null],
  ]);
  expect(episodeRun.getState()).toMatchObject({ stepIndex: 4, result: null });
});

test("pressing a numbered event removes its number and shifts the later ones down", async () => {
  const episodeRun = await goToChronology();
  press(episodeRun, 2, 0);

  press(episodeRun, 2);

  expect(events(episodeRun)).toEqual([
    [1, "picked", null],
    [null, "none", null],
    [null, "none", null],
  ]);
  expect(episodeRun.getState().result).toBeNull();
});

test("pressing the last event of a right order checks it: every event is green and the answer counts", async () => {
  const episodeRun = await goToChronology();

  press(episodeRun, 1, 2, 0);

  expect(episodeRun.getState()).toMatchObject({ stepIndex: 4, result: "right", rightAnswerCount: 2 });
  expect(events(episodeRun)).toEqual([
    [3, "right", null],
    [1, "right", null],
    [2, "right", null],
  ]);

  goOn(episodeRun);
  goOn(episodeRun);
  expect(episodeRun.getState()).toMatchObject({ status: "complete", rightAnswerCount: 2, interactionCount: 2 });
});

test("a wrong order marks each event by its place, and shows the right place of every one", async () => {
  const episodeRun = await goToChronology();

  press(episodeRun, 2, 1, 0);

  expect(episodeRun.getState()).toMatchObject({ result: "wrong", rightAnswerCount: 1 });
  expect(events(episodeRun)).toEqual([
    [3, "right", 3],
    [2, "wrong", 1],
    [1, "wrong", 2],
  ]);
});

test("a number removed is given again to the next event pressed", async () => {
  const episodeRun = await goToChronology();
  press(episodeRun, 2, 1);

  press(episodeRun, 2, 2, 0);

  expect(episodeRun.getState()).toMatchObject({ result: "right", rightAnswerCount: 2 });
  expect(events(episodeRun)).toEqual([
    [3, "right", null],
    [1, "right", null],
    [2, "right", null],
  ]);
});

test("a chronology is checked once: pressing an event again changes nothing", async () => {
  const episodeRun = await goToChronology();
  press(episodeRun, 2, 1, 0);
  const checkedEvents = events(episodeRun);

  press(episodeRun, 0, 1);

  expect(episodeRun.getState()).toMatchObject({ result: "wrong", rightAnswerCount: 1 });
  expect(events(episodeRun)).toEqual(checkedEvents);
});
