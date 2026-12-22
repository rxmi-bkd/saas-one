import type { AxiosResponse } from "axios";

import { backend } from "@/shared/api/backend";

import type { AccountDeletionRequest } from "./models/account-deletion-request";
import type { ChangePasswordRequest } from "./models/change-password-request";
import type { User } from "./models/user";

export function fetchCurrentUser(): Promise<AxiosResponse<User>> {
  return backend.get<User>("/api/v1/mobile/users/me");
}

export function changePassword(oldPassword: string, newPassword: string): Promise<AxiosResponse<void>> {
  const request: ChangePasswordRequest = { oldPassword, newPassword };
  return backend.put<void>("/api/v1/mobile/users/password", request);
}

export function deleteCurrentUser(password: string): Promise<AxiosResponse<void>> {
  const request: AccountDeletionRequest = { password };
  const config = { data: request };
  return backend.delete<void>("/api/v1/mobile/users/me", config);
}
