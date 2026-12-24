import { queryOptions } from "@tanstack/react-query";

import { queryClient } from "@/api/query-client";
import { currentUserQuery } from "@/features/users/current-user-query";

import type { Progress } from "./models/progress";
import { readProgress } from "./progress-storage";

// The one place that holds the progress of the signed-in User. Signing out removes it, like the User, but what is
// stored stays.
// It loads the User first, because progress belongs to them: a screen that waits for progress waits for both.
export const progressQuery = queryOptions({
  queryKey: ["progress"],
  queryFn: async (): Promise<Progress> => {
    const user = await queryClient.query({ ...currentUserQuery, staleTime: Infinity });
    return readProgress(user.id);
  },
  // Only the app changes it, so it never needs to be loaded again.
  staleTime: Infinity,
  gcTime: Infinity,
  // Loading the User already retries, and a phone that cannot be read is for the screen to report.
  retry: false,
});
