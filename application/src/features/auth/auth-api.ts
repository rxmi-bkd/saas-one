import { backend } from "@/api/backend";

import type { AccessToken } from "./models/access-token";
import type { Credentials } from "./models/credentials";
import type { ForgotPasswordRequest } from "./models/forgot-password-request";
import type { SignUpRequest } from "./models/sign-up-request";

export function signIn(email: string, password: string): Promise<AccessToken> {
  const credentials: Credentials = { email, password };
  return backend.post<AccessToken>("/api/v1/public/mobile/security/login", credentials);
}

export function sendForgottenPasswordEmail(email: string): Promise<void> {
  const request: ForgotPasswordRequest = { email };
  return backend.post<void>("/api/v1/public/mobile/security/send-forgotten-password-email", request);
}

export function signUp(email: string, password: string): Promise<void> {
  const request: SignUpRequest = { email, password };
  return backend.post<void>("/api/v1/public/mobile/users", request);
}
