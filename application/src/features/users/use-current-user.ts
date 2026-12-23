import { useQuery } from "@tanstack/react-query";

import { useAuthStore } from "@/features/auth/auth-store";

import { currentUserQuery } from "./current-user-query";

export function useCurrentUser() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  // A screen may render once more while the User is being signed out: it must not load them again.
  return useQuery({ ...currentUserQuery, enabled: isAuthenticated });
}
