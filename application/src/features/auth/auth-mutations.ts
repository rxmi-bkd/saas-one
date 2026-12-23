import { useSubmitMutation } from "@/hooks/use-submit-mutation";

import { sendForgottenPasswordEmail } from "./auth-api";
import { useAuthStore } from "./auth-store";
import type { Credentials } from "./models/credentials";
import type { ForgotPasswordRequest } from "./models/forgot-password-request";
import type { SignUpRequest } from "./models/sign-up-request";

export function useSignIn() {
  const signIn = useAuthStore((state) => state.signIn);
  return useSubmitMutation({
    mutationFn: ({ email, password }: Credentials) => signIn(email, password),
  });
}

type SignUpOptions = {
  /** Runs even when the route guard has already closed the screen. */
  onSuccess: () => void;
};

export function useSignUp({ onSuccess }: SignUpOptions) {
  const signUp = useAuthStore((state) => state.signUp);
  return useSubmitMutation({
    mutationFn: ({ email, password }: SignUpRequest) => signUp(email, password),
    onSuccess,
  });
}

export function useSendForgottenPasswordEmail() {
  return useSubmitMutation({
    mutationFn: ({ email }: ForgotPasswordRequest) => sendForgottenPasswordEmail(email),
  });
}
