import { backend } from "@/api/backend";

import type { AccountDeletionRequest } from "./models/account-deletion-request";
import type { ChangePasswordRequest } from "./models/change-password-request";
import type { User } from "./models/user";

export function fetchCurrentUser(): Promise<User> {
  return backend.get<User>("/api/v1/mobile/users/me");
}

export function changePassword(oldPassword: string, newPassword: string): Promise<void> {
  const request: ChangePasswordRequest = { oldPassword, newPassword };
  return backend.put<void>("/api/v1/mobile/users/password", request);
}

export function deleteCurrentUser(password: string): Promise<void> {
  const request: AccountDeletionRequest = { password };
  return backend.delete<void>("/api/v1/mobile/users/me", request);
}
