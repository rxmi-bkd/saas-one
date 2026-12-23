// Stands in for `expo-secure-store` in tests: it keeps the values in memory.

const items = new Map<string, string>();

// The key under which installed apps already hold their Access Token.
const ACCESS_TOKEN_KEY = "accessToken";

export const fakeSecureStore = {
  /** What the app imports instead of `expo-secure-store`. */
  module: {
    getItemAsync: async (key: string) => items.get(key) ?? null,
    setItemAsync: async (key: string, value: string) => void items.set(key, value),
    deleteItemAsync: async (key: string) => void items.delete(key),
  },

  holdAccessToken(accessToken: string) {
    items.set(ACCESS_TOKEN_KEY, accessToken);
  },

  heldAccessToken(): string | null {
    return items.get(ACCESS_TOKEN_KEY) ?? null;
  },

  reset() {
    items.clear();
  },
};
