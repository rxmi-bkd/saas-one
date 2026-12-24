import { queryClient } from "@/api/query-client";

import type { Progress } from "./models/progress";
import { progressQuery } from "./progress-query";

// Every change of the User's progress goes through here. Without loaded progress, as once the User has signed out,
// there is nothing to change.
function updateProgress(change: (progress: Progress) => Progress) {
  const progress = queryClient.getQueryData(progressQuery.queryKey);
  if (progress === undefined) return;
  queryClient.setQueryData(progressQuery.queryKey, change(progress));
}

/** Records that the User finished an Episode, which opens the next one. Going through a done one again locks nothing. */
export function finishEpisode(prophetStoryId: string, episodeIndex: number) {
  updateProgress((progress) => {
    const finishedCount = progress.finishedEpisodes[prophetStoryId] ?? 0;
    const finishedEpisodes = {
      ...progress.finishedEpisodes,
      [prophetStoryId]: Math.max(finishedCount, episodeIndex + 1),
    };
    return { ...progress, finishedEpisodes };
  });
}
