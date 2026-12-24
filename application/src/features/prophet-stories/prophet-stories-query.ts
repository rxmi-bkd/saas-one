import { queryOptions } from "@tanstack/react-query";

import { fetchProphetStories } from "./prophet-stories-api";

export const prophetStoriesQuery = queryOptions({
  queryKey: ["prophetStories"],
  queryFn: () => fetchProphetStories(),
});
