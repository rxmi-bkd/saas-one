import { queryOptions } from "@tanstack/react-query";

import { fetchCurrentUser } from "./users-api";

// The one place that holds the signed-in User.
export const currentUserQuery = queryOptions({
  queryKey: ["currentUser"],
  queryFn: () => fetchCurrentUser(),
  // Kept while no screen shows it. Signing out is what removes it.
  gcTime: Infinity,
});
