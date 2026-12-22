import { z } from "zod";

export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 64;
// The backend hashes passwords with BCrypt, which refuses more than 72 bytes.
const MAX_PASSWORD_BYTES = 72;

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

type NewPasswordMessages = {
  blank: string;
  tooShort: string;
  tooLong: string;
  tooManyBytes: string;
};

// Accents and emoji take several bytes each, so a password can hold more bytes than characters.
function countUtf8Bytes(text: string): number {
  const encoder = new TextEncoder();
  return encoder.encode(text).length;
}

// The password a signed-in User changes to: the rules the backend checks, and the size limit of BCrypt, which the
// backend does not check but fails on.
export function createNewPasswordRule(messages: NewPasswordMessages) {
  const rule = z
    .string()
    .min(MIN_PASSWORD_LENGTH, messages.tooShort)
    .max(MAX_PASSWORD_LENGTH, messages.tooLong)
    .refine((password) => password.trim() !== "", messages.blank)
    .refine((password) => countUtf8Bytes(password) <= MAX_PASSWORD_BYTES, messages.tooManyBytes);
  return rule;
}

// The password a User types at sign in has no minimum length: the account already has one.
export function createRequiredPasswordRule(requiredMessage: string) {
  const rule = z.string().min(1, requiredMessage);
  return rule;
}
