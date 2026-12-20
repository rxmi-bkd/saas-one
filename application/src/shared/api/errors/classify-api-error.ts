import { ApiError } from "./api-error";
import { NetworkError } from "./network-error";

const HTTP_UNAUTHORIZED = 401;
const HTTP_CONFLICT = 409;
const HTTP_TOO_MANY_REQUESTS = 429;

export type ApiErrorKind = "network" | "unauthorized" | "conflict" | "tooManyRequests" | "other";

export function classifyApiError(error: unknown): ApiErrorKind {
  if (error instanceof NetworkError) return "network";
  if (error instanceof ApiError && error.status === HTTP_UNAUTHORIZED) return "unauthorized";
  if (error instanceof ApiError && error.status === HTTP_CONFLICT) return "conflict";
  if (error instanceof ApiError && error.status === HTTP_TOO_MANY_REQUESTS) return "tooManyRequests";
  return "other";
}
