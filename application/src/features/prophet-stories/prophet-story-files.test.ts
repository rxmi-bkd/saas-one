// Tests run in Node, unlike the app.
/// <reference types="node" />
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { queryClient } from "@/api/query-client";
import { SUPPORTED_LANGUAGES } from "@/features/internationalization/languages";

import type { RawProphetStory, RawStep } from "./models/raw-prophet-story";
import { prophetStoriesQuery } from "./prophet-stories-query";

// The app trusts these files and checks nothing when it reads them, so their mistakes have to be found here.
const FOLDER = join(__dirname, "../../../assets/prophet-stories");
const fileNames: string[] = readdirSync(FOLDER);

// The limits given in `prompts/narrative_architect.md`.
const MAX_NARRATION_WORDS = 80;
const MAX_OPTION_WORDS = 10;

const CHOICE_MECHANISMS = ["anticipation", "motivation", "contrast"];

function readText(fileName: string) {
  return readFileSync(join(FOLDER, fileName), "utf8");
}

function readProphetStory(fileName: string) {
  return JSON.parse(readText(fileName)) as RawProphetStory;
}

function countWords(text: string) {
  return text.match(/[\p{L}\p{N}'’-]+/gu)?.length ?? 0;
}

function indicesOf(items: readonly unknown[]) {
  return items.map((_, index) => index);
}

function numbersOf(items: readonly unknown[]) {
  return items.map((_, index) => index + 1);
}

function expectWords(...texts: string[]) {
  for (const text of texts) expect(text).toMatch(/\S/);
}

function expectValidStep(step: RawStep) {
  switch (step.type) {
    case "narration":
      return expectWords(step.text);
    case "lesson":
      return expectWords(step.lessonTitle, step.moral);
    case "interaction":
      expectWords(step.question, step.explanation, ...step.options);
      expect(new Set(step.options).size).toBe(step.options.length);

      if (step.mechanism === "chronology") {
        expect([3, 4]).toContain(step.options.length);
        // Every event once, in any order.
        expect([...step.correctAnswer].sort()).toEqual(indicesOf(step.options));
      } else {
        expect(CHOICE_MECHANISMS).toContain(step.mechanism);
        expect(step.options).toHaveLength(3);
        expect(indicesOf(step.options)).toContain(step.correctAnswer);
      }
      return;
    default:
      throw new Error(`Unknown step: ${JSON.stringify(step)}`);
  }
}

test("every Prophet Story file is served by the app, in every language", async () => {
  const prophetStories = await queryClient.query(prophetStoriesQuery("fr"));
  const ids = prophetStories.map(({ id }) => id);

  expect(new Set(ids).size).toBe(ids.length);
  expect([...fileNames].sort()).toEqual(
    ids.flatMap((id) => SUPPORTED_LANGUAGES.map((language) => `${id}.${language}.json`)).sort(),
  );
});

test.each(fileNames)("the Episodes and Steps are numbered in order: %s", (fileName) => {
  const { numberOfEpisodes, episodes } = readProphetStory(fileName);

  expect(numberOfEpisodes).toBe(episodes.length);
  expect(episodes.length).toBeGreaterThan(0);
  expect(episodes.map(({ episodeId }) => episodeId)).toEqual(numbersOf(episodes));
  for (const { steps } of episodes) expect(steps.map(({ index }) => index)).toEqual(numbersOf(steps));
});

test.each(fileNames)("every Step can be shown and answered: %s", (fileName) => {
  const { storyTitle, episodes } = readProphetStory(fileName);

  expectWords(storyTitle);
  for (const { title, hook, steps } of episodes) {
    expectWords(title, hook);
    steps.forEach(expectValidStep);
  }
});

test.each(fileNames)("every Episode has an Interaction and ends on its only Lesson: %s", (fileName) => {
  for (const { steps } of readProphetStory(fileName).episodes) {
    const types = steps.map(({ type }) => type);
    expect(types).toContain("interaction");
    expect(types.indexOf("lesson")).toBe(types.length - 1);
  }
});

test.each(fileNames)("the texts stay short enough to read: %s", (fileName) => {
  for (const step of readProphetStory(fileName).episodes.flatMap(({ steps }) => steps)) {
    if (step.type === "narration") expect(countWords(step.text)).toBeLessThanOrEqual(MAX_NARRATION_WORDS);
    if (step.type === "interaction" && step.mechanism !== "chronology") {
      for (const option of step.options) expect(countWords(option)).toBeLessThanOrEqual(MAX_OPTION_WORDS);
    }
  }
});

test.each(fileNames)("Allah is never called by another name: %s", (fileName) => {
  expect(readText(fileName)).not.toMatch(/\b(Dieu|God)\b/);
});

test.each(fileNames)("ﷺ follows the name of the Prophet Muhammad: %s", (fileName) => {
  expect(readText(fileName)).not.toMatch(/Muhammad(?!('s)? ﷺ)/);
});
