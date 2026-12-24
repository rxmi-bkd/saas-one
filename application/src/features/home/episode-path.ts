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
