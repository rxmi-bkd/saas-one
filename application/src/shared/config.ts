const apiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL;

if (!apiBaseUrl) {
  throw new Error(
    "EXPO_PUBLIC_API_BASE_URL is not set. Define it in application/.env.development or application/.env.production.",
  );
}

export const API_BASE_URL: string = apiBaseUrl;

// The address of the Web Client, which serves the legal documents.
const webBaseUrl = process.env.EXPO_PUBLIC_WEB_BASE_URL;

if (!webBaseUrl) {
  throw new Error(
    "EXPO_PUBLIC_WEB_BASE_URL is not set. Define it in application/.env.development or application/.env.production.",
  );
}

export const WEB_BASE_URL: string = webBaseUrl;
