import type { FinishedEpisodes } from "@/features/prophet-stories/episode-states";

/** What a User keeps from one Episode to the next. */
export type Progress = {
  finishedEpisodes: FinishedEpisodes;
};
