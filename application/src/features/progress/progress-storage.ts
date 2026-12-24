import AsyncStorage from "@react-native-async-storage/async-storage";

import { type Progress, progressSchema } from "./models/progress";

// The only file that knows progress is kept on the phone. It is stored under the User's id, so that Users of one phone
// each have their own.
const progressKey = (userId: string) => `progress/${userId}`;

let lastAccess: Promise<unknown> = Promise.resolve();

// Runs one access after the other, in the order they are asked for: an older change never lands over a newer one, and
// a User who signs in again finds the change that was still being stored.
function inTurn<T>(access: () => Promise<T>): Promise<T> {
  const result = lastAccess.then(access);
  lastAccess = result.catch(() => undefined);
  return result;
}

function parseProgress(stored: string | null): Progress {
  let content: unknown;
  try {
    content = JSON.parse(stored ?? "{}");
  } catch {
    content = {};
  }
  const { data } = progressSchema.safeParse(content);
  return data ?? progressSchema.parse({});
}

/** The progress of a User, new when nothing readable is stored. Fails only when the phone itself cannot be read. */
export async function readProgress(userId: string): Promise<Progress> {
  const stored = await inTurn(() => AsyncStorage.getItem(progressKey(userId)));
  return parseProgress(stored);
}

/** Never fails: the change stays in memory, and the next one stores the whole progress again. */
export async function saveProgress(userId: string, progress: Progress): Promise<void> {
  try {
    await inTurn(() => AsyncStorage.setItem(progressKey(userId), JSON.stringify(progress)));
  } catch (error) {
    console.error("Failed to save the progress", error);
  }
}

/** Never fails: it follows an Account Deletion, which has succeeded whatever happens here. */
export async function eraseProgress(userId: string): Promise<void> {
  try {
    await inTurn(() => AsyncStorage.removeItem(progressKey(userId)));
  } catch (error) {
    console.error("Failed to erase the progress", error);
  }
}
