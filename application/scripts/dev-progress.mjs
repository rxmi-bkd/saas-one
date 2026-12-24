// Shows or changes the progress kept on the Android emulator or phone, for development only.
// It needs a development build, one device connected with adb, and a User who has already made some progress.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { parseArgs } from "node:util";

const USAGE = `Usage: npm run dev:progress -- [options]

Without options, shows the progress of every User on the device.

  --lives <0-5>      Lives held. Below 5, the wait for the next one starts now.
  --episodes <n>     Episodes finished in the Prophet Story.
  --story <id>       Prophet Story that --episodes is about. Default: adam.
  --streak <n>       Days of the Streak, up to today. 0 removes it.
  --help             Shows this help.`;

const MAX_LIVES = 5;

// Where AsyncStorage keeps its data on Android.
const DATABASE = "databases/RKStorage";
const DEVICE_COPY = "/data/local/tmp/dev-progress.db";

const appConfig = JSON.parse(readFileSync(new URL("../app.json", import.meta.url), "utf8"));
const APP = appConfig.expo.android.package;

const adb = (...args) => execFileSync("adb", args, { stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 * 1024 * 1024 });

function readOptions() {
  const { values } = parseArgs({
    options: {
      lives: { type: "string" },
      episodes: { type: "string" },
      story: { type: "string", default: "adam" },
      streak: { type: "string" },
      help: { type: "boolean", default: false },
    },
  });

  function toCount(name, max = Number.MAX_SAFE_INTEGER) {
    const value = values[name];
    if (value === undefined) return undefined;
    if (!/^\d+$/.test(value) || Number(value) > max) throw new Error(`--${name} cannot be "${value}".\n\n${USAGE}`);
    return Number(value);
  }

  return {
    help: values.help,
    story: values.story,
    lives: toCount("lives", MAX_LIVES),
    episodes: toCount("episodes"),
    streak: toCount("streak"),
  };
}

// The time and the day come from the device: its clock and time zone may differ from the computer's.
function changeProgress(progress, { lives, episodes, story, streak }) {
  const changed = { ...progress };
  if (lives !== undefined) {
    changed.lives = { count: lives, waitStartedAt: Number(adb("shell", "date", "+%s").toString()) * 1000 };
  }
  if (episodes !== undefined) {
    changed.finishedEpisodes = { ...progress.finishedEpisodes, [story]: episodes };
  }
  if (streak !== undefined) {
    changed.streak = streak === 0 ? null : { days: streak, lastDay: adb("shell", "date", "+%F").toString().trim() };
  }
  return changed;
}

function run(options, localCopy) {
  const { lives, episodes, streak } = options;
  const isChange = [lives, episodes, streak].some((value) => value !== undefined);

  // The app holds the progress in memory: left running, it would store it again over the change.
  if (isChange) adb("shell", "am", "force-stop", APP);
  writeFileSync(localCopy, adb("exec-out", "run-as", APP, "cat", DATABASE));

  const database = new DatabaseSync(localCopy);
  try {
    const rows = database.prepare("SELECT key, value FROM catalystLocalStorage WHERE key LIKE 'progress/%'").all();
    if (rows.length === 0) throw new Error("No progress on the device yet: finish an Episode or lose a Life first.");

    const update = database.prepare("UPDATE catalystLocalStorage SET value = ? WHERE key = ?");
    for (const { key, value } of rows) {
      const stored = JSON.parse(value);
      const progress = isChange ? changeProgress(stored, options) : stored;
      if (isChange) update.run(JSON.stringify(progress), key);
      console.log(key, progress);
    }
  } finally {
    database.close();
  }
  if (!isChange) return;

  try {
    adb("push", localCopy, DEVICE_COPY);
    adb("shell", `run-as ${APP} cp ${DEVICE_COPY} ${DATABASE}`);
  } finally {
    adb("shell", "rm", "-f", DEVICE_COPY);
  }
  console.log("\nSaved. Open the app again to see it.");
}

const folder = mkdtempSync(join(tmpdir(), "dev-progress-"));
try {
  const options = readOptions();
  if (options.help) console.log(USAGE);
  else run(options, join(folder, "storage.db"));
} catch (error) {
  // What adb says is more useful than the command that failed.
  console.error(error.stderr?.toString().trim() || error.message);
  process.exitCode = 1;
} finally {
  rmSync(folder, { recursive: true, force: true });
}
