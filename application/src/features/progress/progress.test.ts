import { queryClient } from "@/api/query-client";
import { useAuthStore } from "@/features/auth/auth-store";
import { type EpisodeRunStore, startEpisode } from "@/features/episode/episode-run";
import { getEpisodeStates } from "@/features/prophet-stories/episode-states";
import { prophetStoriesQuery } from "@/features/prophet-stories/prophet-stories-query";
import { currentUserQuery } from "@/features/users/current-user-query";
import { fakeAsyncStorage } from "@/testing/fake-async-storage";
import { fakeNetwork } from "@/testing/fake-network";
import { fakeSecureStore } from "@/testing/fake-secure-store";

import { progressQuery } from "./progress-query";
import { getStreakDays } from "./streak";

const SIGN_IN = "/api/v1/public/mobile/security/login";
const CURRENT_USER = "/api/v1/mobile/users/me";

const amina = {
  id: "7f1c",
  email: "amina@example.com",
  role: "USER",
  createdAt: "2026-01-05T10:00:00Z",
  enabled: true,
};
const bilal = { ...amina, id: "9b2e", email: "bilal@example.com" };

const auth = () => useAuthStore.getState();

async function signIn(user: typeof amina) {
  fakeNetwork.respond("POST", SIGN_IN, {
    status: 200,
    json: { accessToken: `token-of-${user.id}`, tokenType: "Bearer", expiresIn: 3600 },
  });
  fakeNetwork.respond("GET", CURRENT_USER, { status: 200, json: user });
  await auth().signIn(user.email, "a-password");
}

// Closes the app and opens it again: nothing in memory is left.
async function restartApp() {
  queryClient.clear();
  useAuthStore.setState(useAuthStore.getInitialState(), true);
  await auth().restore();
}

async function startAdam(episodeIndex: number): Promise<EpisodeRunStore> {
  const prophetStories = await queryClient.query(prophetStoriesQuery("fr"));
  const progress = await queryClient.query(progressQuery);
  const episodeRun = startEpisode({ prophetStories, progress, prophetStoryId: "adam", episodeIndex });
  if (episodeRun === null) throw new Error("The Episode was expected to start");
  return episodeRun;
}

// Goes through the rest of an Episode with right answers only.
function finish(episodeRun: EpisodeRunStore) {
  const { episode } = episodeRun.getState();
  episode.steps.forEach((step, stepIndex) => {
    if (step.kind === "interaction") {
      const rightOptions = step.mechanism === "chronology" ? step.correctOrder : [step.correctOption];
      rightOptions.forEach((optionIndex) => episodeRun.getState().pressOption(optionIndex));
    }
    episodeRun.getState().continueFrom(stepIndex);
  });
}

// How many Episodes of Adam are done, as Home shows them.
async function doneOnHome() {
  const prophetStories = await queryClient.query(prophetStoriesQuery("fr"));
  const { finishedEpisodes } = await queryClient.query(progressQuery);
  return getEpisodeStates(prophetStories, finishedEpisodes).adam.filter((state) => state === "done").length;
}

async function streakOnHome() {
  const { streak } = await queryClient.query(progressQuery);
  return getStreakDays(streak, Date.now());
}

// The phone answers at once unless a write is held, so nothing is left to wait for after one turn of the event loop.
function letThePhoneAnswer() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

beforeEach(async () => {
  useAuthStore.setState(useAuthStore.getInitialState(), true);
  await signIn(amina);
});

test("a finished Episode is still finished after the app restarts", async () => {
  finish(await startAdam(0));

  await restartApp();

  expect(await doneOnHome()).toBe(1);
});

test("the Streak is still there after the app restarts", async () => {
  finish(await startAdam(0));

  await restartApp();

  expect(await streakOnHome()).toBe(1);
});

test("an Episode left midway when the app closes starts again from its first Step", async () => {
  const episodeRun = await startAdam(0);
  episodeRun.getState().continueFrom(0);

  await restartApp();

  expect((await startAdam(0)).getState().stepIndex).toBe(0);
  expect(await doneOnHome()).toBe(0);
});

test("a User who signs out finds their progress at the next Sign In", async () => {
  finish(await startAdam(0));

  await auth().signOut();
  await signIn(amina);

  expect(await doneOnHome()).toBe(1);
});

test("a User whose Access Token expired finds their progress at the next Sign In", async () => {
  finish(await startAdam(0));
  fakeNetwork.respond("GET", CURRENT_USER, { status: 401 });
  await queryClient.query(currentUserQuery).catch(() => undefined);
  expect(auth().isAuthenticated).toBe(false);

  await signIn(amina);

  expect(await doneOnHome()).toBe(1);
});

test("two Users of one phone each have their own progress", async () => {
  finish(await startAdam(0));
  await auth().signOut();

  await signIn(bilal);
  expect(await doneOnHome()).toBe(0);
  finish(await startAdam(0));
  finish(await startAdam(1));
  await auth().signOut();

  await signIn(amina);
  expect(await doneOnHome()).toBe(1);
  await auth().signOut();

  await signIn(bilal);
  expect(await doneOnHome()).toBe(2);
});

test("two changes in a row are both kept, even when the phone is slow to store the first one", async () => {
  const releaseFirst = fakeAsyncStorage.holdNextWrite();
  finish(await startAdam(0));
  finish(await startAdam(1));
  releaseFirst();

  await restartApp();

  expect(await doneOnHome()).toBe(2);
});

test("a change still being stored when the User signs out is there at their next Sign In", async () => {
  const release = fakeAsyncStorage.holdNextWrite();
  finish(await startAdam(0));
  await auth().signOut();
  await signIn(amina);

  const done = doneOnHome();
  await letThePhoneAnswer();
  release();

  expect(await done).toBe(1);
});

test("progress still loading when the User signs out does not reach the next User", async () => {
  finish(await startAdam(0));
  await restartApp();
  const lateLoad = queryClient.query(progressQuery).catch(() => undefined);

  await auth().signOut();
  await signIn(bilal);
  await lateLoad;

  expect(await doneOnHome()).toBe(0);
});

describe("Account Deletion", () => {
  beforeEach(() => {
    fakeNetwork.respond("DELETE", CURRENT_USER, { status: 204 });
  });

  // The server deletes the account, but the app never learns it.
  async function loseDeletionAnswer() {
    fakeNetwork.respond("DELETE", CURRENT_USER, { status: 504 });
    await expect(auth().deleteAccount("a-password")).rejects.toThrow();
    fakeNetwork.respond("GET", CURRENT_USER, { status: 404 });
    fakeNetwork.respond("DELETE", CURRENT_USER, { status: 404 });
  }

  test("erases the User's progress and leaves the other User's", async () => {
    finish(await startAdam(0));
    await auth().signOut();
    await signIn(bilal);
    finish(await startAdam(0));

    await auth().deleteAccount("a-password");

    expect(fakeAsyncStorage.holdsProgress(bilal.id)).toBe(false);
    await signIn(amina);
    expect(await doneOnHome()).toBe(1);
  });

  test("erases a change that was still being stored", async () => {
    const release = fakeAsyncStorage.holdNextWrite();
    finish(await startAdam(0));

    const deletion = auth().deleteAccount("a-password");
    await letThePhoneAnswer();
    release();
    await deletion;
    await letThePhoneAnswer();

    expect(fakeAsyncStorage.holdsProgress(amina.id)).toBe(false);
  });

  test("erases the progress when the User is already gone", async () => {
    finish(await startAdam(0));
    fakeNetwork.respond("DELETE", CURRENT_USER, { status: 404 });

    await auth().deleteAccount("a-password");

    expect(fakeAsyncStorage.holdsProgress(amina.id)).toBe(false);
  });

  test("erases the progress of a User whose details were not loaded yet", async () => {
    finish(await startAdam(0));
    fakeNetwork.respond("GET", CURRENT_USER, { status: 400 });
    await restartApp();
    await letThePhoneAnswer();
    fakeNetwork.respond("GET", CURRENT_USER, { status: 200, json: amina });

    await auth().deleteAccount("a-password");

    expect(fakeAsyncStorage.holdsProgress(amina.id)).toBe(false);
  });

  test("erases the progress when the answer was lost and the app restarted before the retry", async () => {
    finish(await startAdam(0));
    await loseDeletionAnswer();
    await restartApp();

    await auth().deleteAccount("a-password");

    expect(fakeAsyncStorage.holdsProgress(amina.id)).toBe(false);
  });

  test("erases it the same way for a User who signed in before the app stored their id", async () => {
    finish(await startAdam(0));
    fakeSecureStore.forgetUserId();
    await loseDeletionAnswer();
    await restartApp();

    await auth().deleteAccount("a-password");

    expect(fakeAsyncStorage.holdsProgress(amina.id)).toBe(false);
  });

  test("keeps the progress when it fails", async () => {
    finish(await startAdam(0));
    fakeNetwork.respond("DELETE", CURRENT_USER, { status: 400 });

    await expect(auth().deleteAccount("wrong-password")).rejects.toThrow();
    await restartApp();

    expect(await doneOnHome()).toBe(1);
  });
});

describe("stored progress", () => {
  test.each([
    ["cut short", '{"finishedEpisodes":{"ad'],
    ["of another shape", '["adam"]'],
    ["empty", "null"],
    ["with an impossible count", '{"finishedEpisodes":{"adam":"two"}}'],
    ["from before a field was added", "{}"],
  ])("%s counts as a fresh start, and new progress is kept", async (_, text) => {
    fakeAsyncStorage.holdProgress(amina.id, text);
    expect(await doneOnHome()).toBe(0);

    finish(await startAdam(0));
    await restartApp();

    expect(await doneOnHome()).toBe(1);
  });

  test.each([
    ["from before the Streak", '{"finishedEpisodes":{"adam":2}}'],
    ["with an unreadable Streak", '{"finishedEpisodes":{"adam":2},"streak":{"days":"two"}}'],
  ])("%s keeps the finished Episodes, and the next one starts a Streak", async (_, text) => {
    fakeAsyncStorage.holdProgress(amina.id, text);
    expect(await doneOnHome()).toBe(2);
    expect(await streakOnHome()).toBe(0);

    finish(await startAdam(0));
    await restartApp();

    expect(await doneOnHome()).toBe(2);
    expect(await streakOnHome()).toBe(1);
  });

  test("that the phone fails to read is reported, then found by trying again", async () => {
    finish(await startAdam(0));
    await restartApp();
    fakeAsyncStorage.failReads();
    await expect(queryClient.query(progressQuery)).rejects.toThrow();

    fakeAsyncStorage.stopFailing();

    expect(await doneOnHome()).toBe(1);
  });
});
