import { useMutation } from "@tanstack/react-query";

import { useAuthStore } from "@/features/auth/auth-store";

import type { AccountDeletionRequest } from "./models/account-deletion-request";
import type { ChangePasswordRequest } from "./models/change-password-request";
import { changePassword } from "./users-api";

export function useChangePassword() {
  return useMutation({
    mutationFn: ({ oldPassword, newPassword }: ChangePasswordRequest) => changePassword(oldPassword, newPassword),
  });
}

export function useDeleteAccount() {
  const deleteAccount = useAuthStore((state) => state.deleteAccount);
  return useMutation({
    mutationFn: ({ password }: AccountDeletionRequest) => deleteAccount(password),
  });
}
