import { ApiError } from "./api-error";
import { NetworkError } from "./network-error";

const HTTP_BAD_REQUEST = 400;
const HTTP_UNAUTHORIZED = 401;
const HTTP_NOT_FOUND = 404;
const HTTP_CONFLICT = 409;
const HTTP_TOO_MANY_REQUESTS = 429;

export type ApiErrorKind =
  "network" | "badRequest" | "unauthorized" | "notFound" | "conflict" | "tooManyRequests" | "other";

export function classifyApiError(error: unknown): ApiErrorKind {
  if (error instanceof NetworkError) return "network";
  if (error instanceof ApiError && error.status === HTTP_BAD_REQUEST) return "badRequest";
  if (error instanceof ApiError && error.status === HTTP_UNAUTHORIZED) return "unauthorized";
  if (error instanceof ApiError && error.status === HTTP_NOT_FOUND) return "notFound";
  if (error instanceof ApiError && error.status === HTTP_CONFLICT) return "conflict";
  if (error instanceof ApiError && error.status === HTTP_TOO_MANY_REQUESTS) return "tooManyRequests";
  return "other";
}

// Maps an error to a screen's own error keys: the kinds it doesn't list fall back to `fallback`.
export function mapApiError<Key extends string>(
  error: unknown,
  keys: Partial<Record<ApiErrorKind, Key>>,
  fallback: Key,
): Key {
  return keys[classifyApiError(error)] ?? fallback;
}
