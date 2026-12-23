import { useAuthStore } from "@/features/auth/auth-store";
import { useSubmitMutation } from "@/hooks/use-submit-mutation";

import type { AccountDeletionRequest } from "./models/account-deletion-request";
import type { ChangePasswordRequest } from "./models/change-password-request";
import { changePassword } from "./users-api";

export function useChangePassword() {
  return useSubmitMutation({
    mutationFn: ({ oldPassword, newPassword }: ChangePasswordRequest) => changePassword(oldPassword, newPassword),
  });
}

export function useDeleteAccount() {
  const deleteAccount = useAuthStore((state) => state.deleteAccount);
  return useSubmitMutation({
    mutationFn: ({ password }: AccountDeletionRequest) => deleteAccount(password),
  });
}
