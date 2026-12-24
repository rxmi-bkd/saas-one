import { queryClient } from "@/api/query-client";

import { getEpisodeStates } from "./episode-states";
import type { ProphetStory } from "./models/prophet-story";
import { prophetStoriesQuery } from "./prophet-stories-query";

function prophetStoryWithEpisodes(id: string, episodeCount: number): ProphetStory {
  const episodes = Array.from({ length: episodeCount }, () => ({ title: "", hook: "", steps: [] }));
  return { id, title: "", episodes };
}

const twoProphetStories = [prophetStoryWithEpisodes("first", 2), prophetStoryWithEpisodes("second", 2)];

test("a new User starts with the first Episode of Adam, the others being locked", async () => {
  const prophetStories = await queryClient.query(prophetStoriesQuery);

  expect(prophetStories.map(({ title }) => title)).toEqual(["Adam, le premier homme et le premier prophète"]);
  expect(getEpisodeStates(prophetStories, {})).toEqual({ adam: ["current", "locked", "locked", "locked"] });
});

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
