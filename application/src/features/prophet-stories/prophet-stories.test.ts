import { queryClient } from "@/api/query-client";
import { type Language, SUPPORTED_LANGUAGES } from "@/features/internationalization/languages";

import { getEpisodeStates } from "./episode-states";
import type { ProphetStory } from "./models/prophet-story";
import type { Step } from "./models/step";
import { prophetStoriesQuery } from "./prophet-stories-query";

function prophetStoryWithEpisodes(id: string, episodeCount: number): ProphetStory {
  const episodes = Array.from({ length: episodeCount }, () => ({ title: "", hook: "", steps: [] }));
  return { id, title: "", episodes };
}

const twoProphetStories = [prophetStoryWithEpisodes("first", 2), prophetStoryWithEpisodes("second", 2)];

test("a new User starts with the first Episode of Adam, the others being locked", async () => {
  const prophetStories = await queryClient.query(prophetStoriesQuery("fr"));

  const { adam, ...others } = getEpisodeStates(prophetStories, {});

  expect(prophetStories[0].title).toBe("Adam, le premier homme et le premier prophète");
  expect(adam).toEqual(["current", "locked", "locked", "locked"]);
  expect(new Set(Object.values(others).flat())).toEqual(new Set(["locked"]));
});

// What a translation must leave alone: everything but the words.
function withoutWords(step: Step) {
  if (step.kind !== "interaction") return { kind: step.kind };
  const { kind, mechanism, options } = step;
  const answer = step.mechanism === "chronology" ? step.correctOrder : step.correctOption;
  return { kind, mechanism, optionCount: options.length, answer };
}

async function fetchWithoutWords(language: Language) {
  const prophetStories = await queryClient.query(prophetStoriesQuery(language));
  return prophetStories.map(({ id, episodes }) => ({
    id,
    episodes: episodes.map(({ steps }) => steps.map(withoutWords)),
  }));
}

test("the Prophet Stories are told in the language asked for", async () => {
  const prophetStories = await queryClient.query(prophetStoriesQuery("en"));

  expect(prophetStories[0].title).toBe("Adam, the first human and the first prophet");
});

test.each(SUPPORTED_LANGUAGES)(
  "only the words of the Prophet Stories change in another language: %s",
  async (language) => {
    expect(await fetchWithoutWords(language)).toEqual(await fetchWithoutWords("fr"));
  },
);

test("finishing an Episode unlocks the next one", () => {
  expect(getEpisodeStates(twoProphetStories, { first: 1 })).toEqual({
    first: ["done", "current"],
    second: ["locked", "locked"],
  });
});

test("finishing a Prophet Story unlocks the first Episode of the next one", () => {
  expect(getEpisodeStates(twoProphetStories, { first: 2 })).toEqual({
    first: ["done", "done"],
    second: ["current", "locked"],
  });
});
