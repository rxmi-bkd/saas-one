import { type ApiErrorKind, mapApiError } from "@/shared/api/errors/classify-api-error";

// Why a request confirmed with the User's password failed.
export type PasswordError = "wrongPassword" | "tooManyRequests" | "network" | "other";

// The fields are validated before sending, so a 400 can only mean a wrong password.
const PASSWORD_ERRORS: Partial<Record<ApiErrorKind, PasswordError>> = {
  badRequest: "wrongPassword",
  tooManyRequests: "tooManyRequests",
  network: "network",
};

export function toPasswordError(error: unknown): PasswordError {
  return mapApiError<PasswordError>(error, PASSWORD_ERRORS, "other");
}
