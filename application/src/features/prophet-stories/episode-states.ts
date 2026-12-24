import type { ProphetStory } from "./models/prophet-story";

/** Finished, next to finish, or not open yet. */
export type EpisodeState = "done" | "current" | "locked";

/** How many Episodes the User has finished in each Prophet Story, by its id. A missing one counts as 0. */
export type FinishedEpisodes = Readonly<Record<string, number>>;

/**
 * The state of every Episode, in order, by Prophet Story id. Episodes open one after the other, and the first one of a
 * Prophet Story opens once the previous Prophet Story is finished.
 */
export function getEpisodeStates(
  prophetStories: readonly ProphetStory[],
  finishedEpisodes: FinishedEpisodes,
): Record<string, EpisodeState[]> {
  const states: Record<string, EpisodeState[]> = {};
  let isOpen = true;

  for (const { id, episodes } of prophetStories) {
    const finishedCount = finishedEpisodes[id] ?? 0;
    const nextState: EpisodeState = isOpen ? "current" : "locked";

    states[id] = episodes.map((_, index) => {
      if (index < finishedCount) return "done";
      return index === finishedCount ? nextState : "locked";
    });
    isOpen = isOpen && finishedCount >= episodes.length;
  }

  return states;
}
