import { queryClient } from "@/api/query-client";
import { type EpisodeRunStore, startEpisode } from "@/features/episode/episode-run";
import { getEpisodeStates } from "@/features/prophet-stories/episode-states";
import { prophetStoriesQuery } from "@/features/prophet-stories/prophet-stories-query";
import { fakeAsyncStorage } from "@/testing/fake-async-storage";
import { fakeNetwork } from "@/testing/fake-network";

import { getHeldLives } from "./lives";
import { settleLives } from "./progress-actions";
import { progressQuery } from "./progress-query";
import { getStreakDays } from "./streak";

const CURRENT_USER = "/api/v1/mobile/users/me";

const amina = {
  id: "7f1c",
  email: "amina@example.com",
  role: "USER",
  createdAt: "2026-01-05T10:00:00Z",
  enabled: true,
};

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

// Opens an Episode of Adam as its screen does, once everything is loaded.
async function openAdam(episodeIndex: number) {
  const prophetStories = await queryClient.query(prophetStoriesQuery("fr"));
  const progress = await queryClient.query(progressQuery);
  return startEpisode({ prophetStories, progress, prophetStoryId: "adam", episodeIndex });
}

async function startAdam(episodeIndex: number): Promise<EpisodeRunStore> {
  const episodeRun = await openAdam(episodeIndex);
  if (episodeRun === null) throw new Error("The Episode was expected to start");
  return episodeRun;
}

function goOn(episodeRun: EpisodeRunStore) {
  const { stepIndex, continueFrom } = episodeRun.getState();
  continueFrom(stepIndex);
}

// Goes on to the next Interaction and answers it, without continuing.
function answerNext(episodeRun: EpisodeRunStore, result: "right" | "wrong") {
  const step = () => episodeRun.getState().episode.steps[episodeRun.getState().stepIndex];
  if (episodeRun.getState().result !== null) goOn(episodeRun);
  while (step().kind !== "interaction") goOn(episodeRun);

  const interaction = step();
  if (interaction.kind !== "interaction" || interaction.mechanism === "chronology") {
    throw new Error("The next Interaction was expected to be a choice");
  }
  const { correctOption } = interaction;
  episodeRun.getState().pressOption(result === "right" ? correctOption : (correctOption + 1) % 2);
}

// Gives wrong answers in the first Episode of Adam, which has two Interactions, starting it again as often as needed.
async function loseLives(count: number): Promise<EpisodeRunStore> {
  let episodeRun = await startAdam(0);
  for (let lost = 0; lost < count; lost++) {
    if (lost > 0 && lost % 2 === 0) episodeRun = await startAdam(0);
    answerNext(episodeRun, "wrong");
  }
  return episodeRun;
}

// Answers both Interactions of the first Episode of Adam, then goes on to its Lesson, the last Step.
async function goToLesson(first: "right" | "wrong" = "right", second: "right" | "wrong" = "right") {
  const episodeRun = await startAdam(0);
  answerNext(episodeRun, first);
  answerNext(episodeRun, second);
  goOn(episodeRun);
  return episodeRun;
}

async function finishFirstEpisode(first?: "right" | "wrong", second?: "right" | "wrong") {
  const episodeRun = await goToLesson(first, second);
  goOn(episodeRun);
  return episodeRun;
}

// The states of the Episodes of Adam and the Streak, as Home shows them.
async function home() {
  const prophetStories = await queryClient.query(prophetStoriesQuery("fr"));
  const { finishedEpisodes, streak } = await queryClient.query(progressQuery);
  return {
    episodes: getEpisodeStates(prophetStories, finishedEpisodes).adam,
    streakDays: getStreakDays(streak, Date.now()),
  };
}

// The Lives shown at the top of Home and of the Episode, and the time left before the next one.
async function shownLives(now = Date.now()) {
  const { lives } = await queryClient.query(progressQuery);
  return getHeldLives(lives, now);
}

function wait(duration: number) {
  jest.setSystemTime(Date.now() + duration);
}

function letThePhoneStore() {
  return new Promise((resolve) => setImmediate(() => resolve(undefined)));
}

// Closes the app and opens it again: nothing in memory is left.
async function restartApp() {
  await letThePhoneStore();
  queryClient.clear();
}

beforeEach(() => {
  // Only the clock is fake: the timers that React Query relies on still run.
  jest.useFakeTimers({
    now: new Date("2026-03-01T08:00:00Z"),
    doNotFake: [
      "hrtime",
      "nextTick",
      "performance",
      "queueMicrotask",
      "setImmediate",
      "clearImmediate",
      "setInterval",
      "clearInterval",
      "setTimeout",
      "clearTimeout",
    ],
  });
  fakeNetwork.respond("GET", CURRENT_USER, { status: 200, json: amina });
});

afterEach(() => {
  jest.useRealTimers();
});

test("a new User has five Lives and waits for none", async () => {
  expect(await shownLives()).toEqual({ count: 5, nextLifeIn: null });
});

test("a wrong answer takes one Life, and a right one takes none", async () => {
  const episodeRun = await startAdam(0);

  answerNext(episodeRun, "right");
  expect(await shownLives()).toEqual({ count: 5, nextLifeIn: null });

  answerNext(episodeRun, "wrong");
  expect(await shownLives()).toEqual({ count: 4, nextLifeIn: 5 * HOUR });
});

test("a chronology takes one Life, once its last event is pressed in the wrong order", async () => {
  // It is two Steps after the second Interaction of the third Episode. The right order is 2, 0, 3, 1.
  fakeAsyncStorage.holdProgress(amina.id, '{"finishedEpisodes":{"adam":2}}');
  const episodeRun = await startAdam(2);
  answerNext(episodeRun, "right");
  answerNext(episodeRun, "right");
  goOn(episodeRun);
  goOn(episodeRun);

  episodeRun.getState().pressOption(0);
  episodeRun.getState().pressOption(3);
  episodeRun.getState().pressOption(2);
  expect(await shownLives()).toMatchObject({ count: 5 });
  episodeRun.getState().pressOption(1);

  expect(await shownLives()).toMatchObject({ count: 4 });
});

describe("the wait for the next Life", () => {
  test("brings one Life back after 5 hours, then starts again for the next one", async () => {
    await loseLives(2);

    wait(5 * HOUR - MINUTE);
    expect(await shownLives()).toEqual({ count: 3, nextLifeIn: MINUTE });

    wait(MINUTE);
    expect(await shownLives()).toEqual({ count: 4, nextLifeIn: 5 * HOUR });
  });

  test("brings Lives back up to five while the app is closed, however long", async () => {
    await loseLives(4);
    await restartApp();

    wait(12 * HOUR);
    expect(await shownLives()).toEqual({ count: 3, nextLifeIn: 3 * HOUR });

    wait(30 * 24 * HOUR);
    expect(await shownLives()).toEqual({ count: 5, nextLifeIn: null });
  });

  test("goes on when another Life is lost", async () => {
    await loseLives(1);
    wait(2 * HOUR);

    await loseLives(1);

    expect(await shownLives()).toEqual({ count: 3, nextLifeIn: 3 * HOUR });
  });

  test("keeps what has passed of it when a Life is lost after another came back", async () => {
    await loseLives(3);
    wait(6 * HOUR);
    expect(await shownLives()).toEqual({ count: 3, nextLifeIn: 4 * HOUR });

    await loseLives(1);

    expect(await shownLives()).toEqual({ count: 2, nextLifeIn: 4 * HOUR });
  });

  test("starts from the next loss once the User has their five Lives again", async () => {
    await loseLives(1);
    wait(7 * HOUR);

    await loseLives(1);

    expect(await shownLives()).toEqual({ count: 4, nextLifeIn: 5 * HOUR });
  });

  test("is shown right on a page whose clock was read just before the loss", async () => {
    const pageOpenedAt = Date.now();
    wait(20_000);
    await loseLives(1);

    expect(await shownLives(pageOpenedAt)).toEqual({ count: 4, nextLifeIn: 5 * HOUR });
  });

  test("is shown right on such a page when a Life came back just before the loss", async () => {
    await loseLives(2);
    wait(5 * HOUR - 10_000);
    const pageOpenedAt = Date.now();
    wait(20_000);

    await loseLives(1);

    expect(await shownLives(pageOpenedAt)).toEqual({ count: 3, nextLifeIn: 5 * HOUR });
    expect(await shownLives()).toEqual({ count: 3, nextLifeIn: 5 * HOUR - 10_000 });
  });
});

describe("a clock set back", () => {
  test("starts the wait again from then, so that it never exceeds 5 hours", async () => {
    await loseLives(2);
    wait(-48 * HOUR);
    settleLives();

    wait(5 * HOUR);

    expect(await shownLives()).toEqual({ count: 4, nextLifeIn: 5 * HOUR });
  });

  test("gives and takes no Life", async () => {
    await loseLives(2);

    wait(-48 * HOUR);

    expect(await shownLives()).toEqual({ count: 3, nextLifeIn: 5 * HOUR });
  });

  test("starts the wait again when a Life is lost before the app has noticed", async () => {
    await loseLives(1);
    wait(-48 * HOUR);

    await loseLives(1);
    wait(5 * HOUR);

    expect(await shownLives()).toEqual({ count: 4, nextLifeIn: 5 * HOUR });
  });

  test("does not take the Lives that had come back, even after the app restarts", async () => {
    await loseLives(3);
    wait(6 * HOUR);
    await restartApp();
    await queryClient.query(progressQuery);
    settleLives();
    await restartApp();

    wait(-6 * HOUR);

    expect(await shownLives()).toMatchObject({ count: 3 });
  });
});

test("settling the Lives stores nothing when none came back", async () => {
  await shownLives();

  settleLives();
  await letThePhoneStore();

  expect(fakeAsyncStorage.holdsProgress(amina.id)).toBe(false);
});

describe("a lost Life", () => {
  test("is taken once, however fast the option is pressed again", async () => {
    const episodeRun = await startAdam(0);
    answerNext(episodeRun, "wrong");

    episodeRun.getState().pressOption(0);
    episodeRun.getState().pressOption(1);

    expect(await shownLives()).toMatchObject({ count: 4 });
  });

  test("stays lost when the Episode is quit or the app is closed", async () => {
    await loseLives(1);
    expect(await shownLives()).toMatchObject({ count: 4 });

    await restartApp();

    expect(await shownLives()).toMatchObject({ count: 4 });
  });

  test("is lost the same way in a done Episode gone through again", async () => {
    await finishFirstEpisode();
    expect(await shownLives()).toMatchObject({ count: 4 });

    await loseLives(1);

    expect(await shownLives()).toMatchObject({ count: 3 });
  });
});

describe("finishing an Episode", () => {
  test("costs one Life when every answer was right", async () => {
    await finishFirstEpisode();

    expect(await shownLives()).toEqual({ count: 4, nextLifeIn: 5 * HOUR });
  });

  test.each([
    ["one wrong answer", "wrong", "right", 3],
    ["two wrong answers", "wrong", "wrong", 2],
  ] as const)("costs one Life more than %s", async (_, first, second, count) => {
    const episodeRun = await finishFirstEpisode(first, second);

    expect(episodeRun.getState()).toMatchObject({ status: "complete" });
    expect(await shownLives()).toMatchObject({ count });
  });

  test("costs one Life again in a done Episode", async () => {
    await finishFirstEpisode();

    await finishFirstEpisode();

    expect(await shownLives()).toMatchObject({ count: 3 });
  });

  test("costs one Life when the last button is pressed twice", async () => {
    const episodeRun = await goToLesson();
    const { stepIndex, continueFrom } = episodeRun.getState();

    continueFrom(stepIndex);
    continueFrom(stepIndex);

    expect(await shownLives()).toMatchObject({ count: 4 });
  });

  test("costs nothing until then: an Episode quit on its Lesson takes only its wrong answers", async () => {
    await goToLesson("right", "right");
    expect(await shownLives()).toMatchObject({ count: 5 });

    await goToLesson("wrong", "right");
    expect(await shownLives()).toMatchObject({ count: 4 });
  });

  test("lets a wait already running go on", async () => {
    await loseLives(1);
    wait(2 * HOUR);

    await finishFirstEpisode();

    expect(await shownLives()).toEqual({ count: 3, nextLifeIn: 3 * HOUR });
  });

  test("takes a Life that stays lost after the app restarts", async () => {
    await finishFirstEpisode();

    await restartApp();

    expect(await shownLives()).toEqual({ count: 4, nextLifeIn: 5 * HOUR });
    expect(await home()).toMatchObject({ episodes: ["done", "current", "locked", "locked"], streakDays: 1 });
  });

  test("with the last Life completes it, unlocks the next one and counts for the Streak", async () => {
    await loseLives(4);

    const episodeRun = await finishFirstEpisode();

    expect(episodeRun.getState()).toMatchObject({ status: "complete" });
    expect(await home()).toEqual({ episodes: ["done", "current", "locked", "locked"], streakDays: 1 });
    expect(await shownLives()).toEqual({ count: 0, nextLifeIn: 5 * HOUR });
  });

  test("with the last Life lets no Episode start until one comes back", async () => {
    await loseLives(4);
    await finishFirstEpisode();

    wait(5 * HOUR - 1);
    expect(await openAdam(0)).toBeNull();
    expect(await openAdam(1)).toBeNull();

    wait(1);
    expect(await openAdam(1)).not.toBeNull();
  });
});

describe("the last Life lost to a wrong answer", () => {
  test("ends the Episode once the User has read the explanation", async () => {
    const episodeRun = await loseLives(5);
    expect(episodeRun.getState()).toMatchObject({ status: "ongoing", result: "wrong" });
    expect(await shownLives()).toEqual({ count: 0, nextLifeIn: 5 * HOUR });

    goOn(episodeRun);

    expect(episodeRun.getState()).toMatchObject({ status: "outOfLives" });
  });

  test("ends the Episode even if a Life comes back before the User continues", async () => {
    const episodeRun = await loseLives(5);
    wait(6 * HOUR);

    goOn(episodeRun);

    expect(episodeRun.getState()).toMatchObject({ status: "outOfLives" });
    expect(await shownLives()).toEqual({ count: 1, nextLifeIn: 4 * HOUR });
  });

  test("is not lost while another one came back during the Episode", async () => {
    await loseLives(4);
    const episodeRun = await startAdam(0);
    wait(5 * HOUR);

    answerNext(episodeRun, "wrong");
    goOn(episodeRun);

    expect(episodeRun.getState()).toMatchObject({ status: "ongoing" });
  });
});

describe("without any Life", () => {
  test("neither the current Episode nor a done one starts", async () => {
    await finishFirstEpisode();
    await loseLives(4);

    expect(await openAdam(0)).toBeNull();
    expect(await openAdam(1)).toBeNull();
  });

  test("an Episode starts again as soon as a Life comes back", async () => {
    await loseLives(5);
    wait(5 * HOUR - 1);
    expect(await openAdam(0)).toBeNull();

    wait(1);

    expect(await openAdam(0)).not.toBeNull();
  });
});

describe("stored progress", () => {
  test("from before Lives existed loads with five Lives and the finished Episodes", async () => {
    fakeAsyncStorage.holdProgress(amina.id, '{"finishedEpisodes":{"adam":1}}');

    expect(await shownLives()).toEqual({ count: 5, nextLifeIn: null });
    expect(await openAdam(1)).not.toBeNull();
  });

  test.each([
    ["too many Lives", '{"count":9,"waitStartedAt":0}'],
    ["Lives below zero", '{"count":-1,"waitStartedAt":0}'],
    ["no start of the wait", '{"count":2}'],
  ])("with %s counts as five Lives and keeps the finished Episodes", async (_, lives) => {
    fakeAsyncStorage.holdProgress(amina.id, `{"finishedEpisodes":{"adam":1},"lives":${lives}}`);

    expect(await shownLives()).toEqual({ count: 5, nextLifeIn: null });
    expect(await openAdam(1)).not.toBeNull();
  });
});
