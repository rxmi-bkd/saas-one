export const MIN_PASSWORD_LENGTH = 8;

const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidFirstName(firstName: string): boolean {
  return firstName.trim().length > 0;
}

// Only checks the shape: the backend stays the judge of whether the address is real.
export function isValidEmail(email: string): boolean {
  return EMAIL_SHAPE.test(email.trim());
}

export function isValidPassword(password: string): boolean {
  return password.length >= MIN_PASSWORD_LENGTH;
}
