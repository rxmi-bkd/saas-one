import { queryOptions } from "@tanstack/react-query";

import type { Language } from "@/features/internationalization/languages";

import { fetchProphetStories } from "./prophet-stories-api";

// Each language is cached on its own: changing it loads the Prophet Stories again, and leaves the progress alone.
export const prophetStoriesQuery = (language: Language) =>
  queryOptions({
    queryKey: ["prophetStories", language],
    queryFn: () => fetchProphetStories(language),
  });
