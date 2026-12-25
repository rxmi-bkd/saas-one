import { getEpisodeStates } from "@/features/prophet-stories/episode-states";
import type { ProphetStory } from "@/features/prophet-stories/models/prophet-story";

import { ROW_HEIGHT, getDrawnRange, getStartingPlace } from "./episode-path";

function prophetStoryWithEpisodes(id: string, episodeCount: number): ProphetStory {
  const episodes = Array.from({ length: episodeCount }, () => ({ title: "", hook: "", steps: [] }));
  return { id, title: "", episodes };
}

const prophetStories = [prophetStoryWithEpisodes("first", 2), prophetStoryWithEpisodes("second", 8)];

test.each([
  ["at the top for a new User", {}, { prophetStoryIndex: 0, offset: 0 }],
  ["at the next Prophet Story once one is finished", { first: 2 }, { prophetStoryIndex: 1, offset: 0 }],
  [
    "at the banner while the current Episode fits below it",
    { first: 2, second: 3 },
    { prophetStoryIndex: 1, offset: 0 },
  ],
  [
    "further down when the current Episode would be off the screen",
    { first: 2, second: 6 },
    { prophetStoryIndex: 1, offset: 3 * ROW_HEIGHT },
  ],
  ["at the top once everything is finished", { first: 2, second: 8 }, { prophetStoryIndex: 0, offset: 0 }],
])("Home opens %s", (_, finishedEpisodes, startingPlace) => {
  expect(getStartingPlace(prophetStories, getEpisodeStates(prophetStories, finishedEpisodes))).toEqual(startingPlace);
});

test("Home opens at the top without any Prophet Story", () => {
  expect(getStartingPlace([], {})).toEqual({ prophetStoryIndex: 0, offset: 0 });
});

describe("the Prophet Stories drawn on Home", () => {
  // Ten Prophet Stories of 500 each, on a screen of 600.
  const frames = Array.from({ length: 10 }, (_, index) => ({ y: index * 500, height: 500 }));

  test.each([
    ["at the top", 0, { first: 0, last: 2 }],
    ["in the middle", 2000, { first: 2, last: 6 }],
    ["at the bottom", 4400, { first: 7, last: 9 }],
  ])("are those within one screen of what shows: %s", (_, scrollY, range) => {
    expect(getDrawnRange(frames, scrollY, 600)).toEqual(range);
  });

  test("are chosen among those already laid out", () => {
    expect(getDrawnRange([undefined, undefined, frames[2]], 1000, 600)).toEqual({ first: 2, last: 2 });
    expect(getDrawnRange([], 0, 600)).toBeNull();
  });
});
