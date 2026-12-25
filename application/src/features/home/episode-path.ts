import type { EpisodeState } from "@/features/prophet-stories/episode-states";
import type { ProphetStory } from "@/features/prophet-stories/models/prophet-story";

/** Height of the row of an Episode on the path. */
export const ROW_HEIGHT = 104;

// How far each Episode is shifted from the center of the path, repeated for as many Episodes as needed.
const OFFSETS = [0, -56, -56, 0, 56, 56];

export const MAX_OFFSET = Math.max(...OFFSETS);

/** The side a Prophet Story's path bends towards first: left, then right for the next one, and so on. */
export function getFirstBend(prophetStoryIndex: number): "left" | "right" {
  return prophetStoryIndex % 2 === 0 ? "left" : "right";
}

/** How far each Episode of a Prophet Story is shifted from the center of the path: negative to the left. */
export function getEpisodeOffsets(prophetStoryIndex: number, episodeCount: number): number[] {
  const direction = getFirstBend(prophetStoryIndex) === "left" ? 1 : -1;
  return Array.from({ length: episodeCount }, (_, index) => OFFSETS[index % OFFSETS.length] * direction);
}

// How many Episodes, with the banner of their Prophet Story, show above the current one on a small phone.
const EPISODES_ABOVE_CURRENT = 3;

/**
 * Where Home opens: at the Prophet Story in progress, scrolled past its first Episodes when they would push the current
 * one off the screen. It opens at the top once every Episode is done.
 */
export function getStartingPlace(
  prophetStories: readonly ProphetStory[],
  episodeStates: Readonly<Record<string, readonly EpisodeState[]>>,
): { prophetStoryIndex: number; offset: number } {
  const prophetStoryIndex = prophetStories.findIndex(({ id }) => episodeStates[id].includes("current"));
  if (prophetStoryIndex === -1) return { prophetStoryIndex: 0, offset: 0 };

  const episodeIndex = episodeStates[prophetStories[prophetStoryIndex].id].indexOf("current");
  return { prophetStoryIndex, offset: Math.max(0, episodeIndex - EPISODES_ABOVE_CURRENT) * ROW_HEIGHT };
}

/** Where a Prophet Story sits in the path, once it is laid out. */
export type Frame = {
  y: number;
  height: number;
};

/** The first and last Prophet Stories whose Episodes are drawn, by their place on Home. */
export type DrawnRange = {
  first: number;
  last: number;
};

/**
 * The Prophet Stories to draw: those on the screen, and those less than one screen above or below it, to be ready before
 * they are scrolled to. Null while none of them is laid out.
 */
export function getDrawnRange(
  frames: readonly (Frame | undefined)[],
  scrollY: number,
  screenHeight: number,
): DrawnRange | null {
  const isNear = (frame: Frame | undefined) =>
    frame !== undefined && frame.y < scrollY + 2 * screenHeight && frame.y + frame.height > scrollY - screenHeight;

  const first = frames.findIndex(isNear);
  return first === -1 ? null : { first, last: frames.findLastIndex(isNear) };
}

/** The SVG path that links the Episodes, bending halfway between each pair, around the given center. */
export function getPathLine(offsets: readonly number[], centerX: number): string {
  const points = offsets.map((offset, index) => ({ x: centerX + offset, y: (index + 0.5) * ROW_HEIGHT }));

  const segments = points.map(({ x, y }, index) => {
    if (index === 0) return `M${x} ${y}`;
    const previous = points[index - 1];
    const middleY = (previous.y + y) / 2;
    return `C${previous.x} ${middleY} ${x} ${middleY} ${x} ${y}`;
  });
  return segments.join(" ");
}
