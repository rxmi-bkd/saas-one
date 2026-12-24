import type { Streak } from "./models/progress";

// Midday exists on every day in every time zone, while daylight saving can skip midnight.
const MIDDAY = 12;

// The calendar day of a moment in the phone's time zone, or the one some days before it. Days written this way sort in
// order as text. Counting in hours would be wrong, because daylight saving makes days of 23 and of 25 hours.
function toDay(time: number, daysBefore = 0): string {
  const date = new Date(time);
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate() - daysBefore, MIDDAY);
  const month = String(day.getMonth() + 1).padStart(2, "0");
  const dayOfMonth = String(day.getDate()).padStart(2, "0");
  return `${day.getFullYear()}-${month}-${dayOfMonth}`;
}

/**
 * The Streak to show: 0 for a new User, or once a full day is missed. The last day may be after today, when `now` is a
 * little late or the clock was set back: the Streak still stands.
 */
export function getStreakDays(streak: Streak | null, now: number): number {
  return streak !== null && streak.lastDay >= toDay(now, 1) ? streak.days : 0;
}

/** The Streak once the User has finished an Episode: one more day, unless today is already counted. */
export function extendStreak(streak: Streak | null, now: number): Streak {
  const today = toDay(now);
  if (streak !== null && streak.lastDay >= today) return streak;
  return { days: getStreakDays(streak, now) + 1, lastDay: today };
}
