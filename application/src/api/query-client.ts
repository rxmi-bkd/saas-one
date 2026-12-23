import { QueryClient, focusManager } from "@tanstack/react-query";
import { AppState } from "react-native";

import { ApiError } from "./errors/api-error";

const MAX_RETRIES = 2;
const ONE_SECOND = 1000;

// The server refused the request: sending it again would give the same answer.
function isRefused(error: Error): boolean {
  return error instanceof ApiError && error.status >= 400 && error.status < 500;
}

// Holds the server data, in memory only. It lives outside React because the auth store uses it too.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => failureCount < MAX_RETRIES && !isRefused(error),
    },
    mutations: {
      retry: false,
      // A mutation remembers what was submitted, passwords included: forget it once its screen is gone.
      // Not 0: a request still running then would be checked again without any pause.
      gcTime: ONE_SECOND,
    },
  },
});

// React Query only knows how to notice that a browser tab gets the focus back. Here, it is the app returning to the foreground.
AppState.addEventListener("change", (status) => focusManager.setFocused(status === "active"));
