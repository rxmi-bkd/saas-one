import { z } from "zod";

export const MIN_PASSWORD_LENGTH = 8;

// The rules take the messages, so they hold without the translator and can be tested alone.

export function createEmailRule(invalidMessage: string) {
  const validEmail = z.email(invalidMessage);
  const rule = z.string().trim().pipe(validEmail);
  return rule;
}

// The password a User picks at sign up.
export function createMinPasswordRule(tooShortMessage: string) {
  const rule = z.string().min(MIN_PASSWORD_LENGTH, tooShortMessage);
  return rule;
}

// The password a User types at sign in has no minimum length: the account already has one.
export function createRequiredPasswordRule(requiredMessage: string) {
  const rule = z.string().min(1, requiredMessage);
  return rule;
}
