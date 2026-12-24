import { queryClient } from "@/api/query-client";
import { currentUserQuery } from "@/features/users/current-user-query";

import { withoutOneLife } from "./lives";
import type { Progress } from "./models/progress";
import { progressQuery } from "./progress-query";
import { saveProgress } from "./progress-storage";
import { extendStreak } from "./streak";

// Every change of the User's progress goes through here: it shows at once, and is stored behind it. Without loaded
// progress, as once the User has signed out, there is nothing to change. Signing out forgets the User and their
// progress together, so progress is never stored under another User.
function updateProgress(change: (progress: Progress) => Progress) {
  const user = queryClient.getQueryData(currentUserQuery.queryKey);
  const progress = queryClient.getQueryData(progressQuery.queryKey);
  if (user === undefined || progress === undefined) return;

  const changed = change(progress);
  queryClient.setQueryData(progressQuery.queryKey, changed);
  void saveProgress(user.id, changed);
}

/**
 * Records that the User finished an Episode, which opens the next one and counts for their Streak. Going through a done
 * one again locks nothing, and counts too.
 */
export function finishEpisode(prophetStoryId: string, episodeIndex: number) {
  updateProgress((progress) => {
    const finishedCount = progress.finishedEpisodes[prophetStoryId] ?? 0;
    const finishedEpisodes = {
      ...progress.finishedEpisodes,
      [prophetStoryId]: Math.max(finishedCount, episodeIndex + 1),
    };
    return { ...progress, finishedEpisodes, streak: extendStreak(progress.streak, Date.now()) };
  });
}

/** Takes a Life for a wrong answer, saved at once. Returns whether it was the last one. */
export function loseLife(): boolean {
  let wasLast = false;
  updateProgress((progress) => {
    const lives = withoutOneLife(progress.lives, Date.now());
    wasLast = lives.count === 0;
    return { ...progress, lives };
  });
  return wasLast;
}
