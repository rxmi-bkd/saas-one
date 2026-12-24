// Stands in for AsyncStorage in tests: it keeps the values in memory, as the phone does when the app closes.

const items = new Map<string, string>();
let areReadsFailing = false;
let slowWrite: Promise<void> | null = null;

// The key under which installed apps already hold the progress of a User.
const progressKey = (userId: string) => `progress/${userId}`;

export const fakeAsyncStorage = {
  /** What the app imports as the default export of `@react-native-async-storage/async-storage`. */
  module: {
    getItem: async (key: string) => {
      if (areReadsFailing) throw new Error("The phone cannot be read");
      return items.get(key) ?? null;
    },
    setItem: async (key: string, value: string) => {
      const heldUntil = slowWrite;
      slowWrite = null;
      if (heldUntil !== null) await heldUntil;
      items.set(key, value);
    },
    removeItem: async (key: string) => void items.delete(key),
  },

  /** Puts text in the place of a User's progress, such as what an earlier version of the app has stored. */
  holdProgress(userId: string, text: string) {
    items.set(progressKey(userId), text);
  },

  /** Whether anything is left of a User's progress. */
  holdsProgress(userId: string): boolean {
    return items.has(progressKey(userId));
  },

  failReads() {
    areReadsFailing = true;
  },

  stopFailing() {
    areReadsFailing = false;
  },

  /** Makes the next write land only once the returned function is called. The ones after it are not slowed down. */
  holdNextWrite(): () => void {
    let release = () => {};
    slowWrite = new Promise((resolve) => {
      release = resolve;
    });
    return release;
  },

  reset() {
    items.clear();
    areReadsFailing = false;
    slowWrite = null;
  },
};
