import { queryClient } from "@/api/query-client";
import { startEpisode } from "@/features/episode/episode-run";
import { prophetStoriesQuery } from "@/features/prophet-stories/prophet-stories-query";
import { fakeNetwork } from "@/testing/fake-network";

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

// Moves the clock of the phone, set to the time zone of the tests: Europe/Paris.
function setClock(localTime: string) {
  jest.setSystemTime(new Date(localTime));
}

// Goes through an Episode of Adam with right answers only, up to its end.
async function finishAdam(episodeIndex: number) {
  const prophetStories = await queryClient.query(prophetStoriesQuery("fr"));
  const progress = await queryClient.query(progressQuery);
  const episodeRun = startEpisode({ prophetStories, progress, prophetStoryId: "adam", episodeIndex });
  if (episodeRun === null) throw new Error("The Episode was expected to start");

  episodeRun.getState().episode.steps.forEach((step, stepIndex) => {
    if (step.kind === "interaction") {
      const rightOptions = step.mechanism === "chronology" ? step.correctOrder : [step.correctOption];
      rightOptions.forEach((optionIndex) => episodeRun.getState().pressOption(optionIndex));
    }
    episodeRun.getState().continueFrom(stepIndex);
  });
}

// The Streak at the top of Home, at the time its screen knows: now, unless it has not refreshed yet.
async function streakOnHome(now = Date.now()) {
  const { streak } = await queryClient.query(progressQuery);
  return getStreakDays(streak, now);
}

beforeEach(() => {
  jest.useFakeTimers();
  setClock("2026-05-12T09:00");
  fakeNetwork.respond("GET", CURRENT_USER, { status: 200, json: amina });
});

afterEach(() => {
  jest.useRealTimers();
});

test("a new User has no Streak, and the first Episode of the day starts one", async () => {
  expect(await streakOnHome()).toBe(0);

  await finishAdam(0);

  expect(await streakOnHome()).toBe(1);
});

test("the first Episode finished in a day adds one to the Streak, and the next ones that day nothing", async () => {
  await finishAdam(0);
  await finishAdam(1);
  expect(await streakOnHome()).toBe(1);

  setClock("2026-05-13T21:00");
  await finishAdam(2);
  expect(await streakOnHome()).toBe(2);
  await finishAdam(3);
  expect(await streakOnHome()).toBe(2);
});

test("the Streak still shows the whole next day, and shows 0 once a full day is missed", async () => {
  await finishAdam(0);

  setClock("2026-05-13T23:59:59");
  expect(await streakOnHome()).toBe(1);

  setClock("2026-05-14T00:00");
  expect(await streakOnHome()).toBe(0);
});

test("finishing an Episode after a missed day starts the Streak again at 1", async () => {
  await finishAdam(0);
  setClock("2026-05-13T09:00");
  await finishAdam(1);
  expect(await streakOnHome()).toBe(2);

  setClock("2026-05-15T09:00");
  await finishAdam(2);

  expect(await streakOnHome()).toBe(1);
});

test("going through a done Episode again counts for the Streak", async () => {
  await finishAdam(0);

  setClock("2026-05-13T09:00");
  await finishAdam(0);

  expect(await streakOnHome()).toBe(2);
});

test("a screen whose time is a little late shows the Streak of an Episode finished since, even past midnight", async () => {
  await finishAdam(0);
  setClock("2026-05-12T23:59:50");
  const lateTime = Date.now();

  setClock("2026-05-13T00:00:10");
  await finishAdam(1);

  expect(await streakOnHome(lateTime)).toBe(2);
});

describe("a day is a calendar day in the phone's time zone", () => {
  test.each([
    ["two minutes apart around midnight", "2026-05-12T23:59", "2026-05-13T00:01"],
    ["at both ends of two days", "2026-05-12T00:01", "2026-05-13T23:59"],
    ["at the end of a month", "2026-02-28T09:00", "2026-03-01T09:00"],
    ["at the end of a year", "2026-12-31T09:00", "2027-01-01T09:00"],
    ["just after the day of 23 hours", "2026-03-29T12:00", "2026-03-30T00:30"],
    ["late in the day of 25 hours", "2026-10-24T12:00", "2026-10-25T23:30"],
  ])("two days in a row: %s", async (_, first, second) => {
    setClock(first);
    await finishAdam(0);

    setClock(second);
    expect(await streakOnHome()).toBe(1);
    await finishAdam(1);

    expect(await streakOnHome()).toBe(2);
  });

  test.each([
    ["over the day of 23 hours", "2026-03-28T23:30", "2026-03-30T00:30"],
    ["over the day of 25 hours", "2026-10-24T23:30", "2026-10-26T00:30"],
  ])("a full day missed: %s", async (_, first, second) => {
    setClock(first);
    await finishAdam(0);

    setClock(second);

    expect(await streakOnHome()).toBe(0);
  });

  test("both ends of the day of 25 hours are the same day", async () => {
    setClock("2026-10-25T00:10");
    await finishAdam(0);

    setClock("2026-10-25T23:50");
    await finishAdam(1);

    expect(await streakOnHome()).toBe(1);
  });
});

describe("a clock set back", () => {
  beforeEach(async () => {
    await finishAdam(0);
    setClock("2026-05-13T09:00");
    await finishAdam(1);
    setClock("2026-05-10T09:00");
  });

  test("leaves the Streak as it is", async () => {
    expect(await streakOnHome()).toBe(2);
  });

  test("neither adds to the Streak nor breaks it when an Episode is finished", async () => {
    await finishAdam(2);
    expect(await streakOnHome()).toBe(2);

    setClock("2026-05-14T09:00");
    expect(await streakOnHome()).toBe(2);
    await finishAdam(3);
    expect(await streakOnHome()).toBe(3);
  });
});
