import { queryClient } from "@/api/query-client";
import { currentUserQuery } from "@/features/users/current-user-query";

import { withReturnedLives, withoutOneLife } from "./lives";
import type { Progress } from "./models/progress";
import { progressQuery } from "./progress-query";
import { eraseProgress, saveProgress } from "./progress-storage";
import { extendStreak } from "./streak";

// Every change of the User's progress goes through here: it shows at once, and is stored behind it. Without loaded
// progress, as once the User has signed out, there is nothing to change. Signing out forgets the User and their
// progress together, so progress is never stored under another User.
function updateProgress(change: (progress: Progress) => Progress) {
  const user = queryClient.getQueryData(currentUserQuery.queryKey);
  const progress = queryClient.getQueryData(progressQuery.queryKey);
  if (user === undefined || progress === undefined) return;

  const changed = change(progress);
  if (changed === progress) return;

  queryClient.setQueryData(progressQuery.queryKey, changed);
  void saveProgress(user.id, changed);
}

/**
 * Records that the User finished an Episode, which opens the next one, counts for their Streak and takes a Life, even
 * the last one. All of it is saved at once. Going through a done one again locks nothing, and counts and costs the same.
 */
export function finishEpisode(prophetStoryId: string, episodeIndex: number) {
  updateProgress((progress) => {
    const finishedCount = progress.finishedEpisodes[prophetStoryId] ?? 0;
    const finishedEpisodes = {
      ...progress.finishedEpisodes,
      [prophetStoryId]: Math.max(finishedCount, episodeIndex + 1),
    };
    const now = Date.now();
    return {
      ...progress,
      finishedEpisodes,
      streak: extendStreak(progress.streak, now),
      lives: withoutOneLife(progress.lives, now),
    };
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

/**
 * Counts in the Lives that came back, and starts the wait again when the clock was set back. Called as soon as the app
 * can see it: otherwise a clock set back would take those Lives away. It reads the clock itself, because the time of a
 * page is a little late and would pass for a clock set back.
 */
export function settleLives() {
  updateProgress((progress) => {
    const lives = withReturnedLives(progress.lives, Date.now());
    return lives === progress.lives ? progress : { ...progress, lives };
  });
}

/**
 * Erases what the phone keeps for a User whose account is deleted. Sign them out first, so that no change is stored
 * after it. Never fails.
 */
export function forgetProgress(userId: string): Promise<void> {
  return eraseProgress(userId);
}
