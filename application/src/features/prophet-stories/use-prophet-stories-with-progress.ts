import { useQuery } from "@tanstack/react-query";

import { useAuthStore } from "@/features/auth/auth-store";
import { progressQuery } from "@/features/progress/progress-query";

import { prophetStoriesQuery } from "./prophet-stories-query";

// The Prophet Stories and how far the User is in them: a page needs both, so they load, fail and are retried as one.
export function useProphetStoriesWithProgress() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const prophetStories = useQuery(prophetStoriesQuery);
  // A screen may render once more while the User is being signed out: it must not load their progress again.
  const progress = useQuery({ ...progressQuery, enabled: isAuthenticated });

  const data =
    prophetStories.data !== undefined && progress.data !== undefined
      ? { prophetStories: prophetStories.data, progress: progress.data }
      : undefined;

  function retry() {
    if (prophetStories.data === undefined) void prophetStories.refetch();
    if (progress.data === undefined) void progress.refetch();
  }

  return {
    data,
    // Only what keeps the page from showing: once loaded, a refresh that fails changes nothing.
    status: {
      error: (prophetStories.data === undefined ? prophetStories.error : null) ?? progress.error,
      hasFailed: prophetStories.errorUpdateCount > 0 || progress.errorUpdateCount > 0,
      isLoading: prophetStories.isFetching || progress.isFetching,
      onRetry: retry,
    },
  };
}
