function requireVariable(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`${name} is not set. Define it in application/.env.development or application/.env.production.`);
  }
  return value;
}

// Expo replaces each `process.env.EXPO_PUBLIC_*` when it builds the bundle, so the names must be written out in full here.
export const API_BASE_URL = requireVariable("EXPO_PUBLIC_API_BASE_URL", process.env.EXPO_PUBLIC_API_BASE_URL);

// The address of the Web Client, which serves the legal documents.
export const WEB_BASE_URL = requireVariable("EXPO_PUBLIC_WEB_BASE_URL", process.env.EXPO_PUBLIC_WEB_BASE_URL);
