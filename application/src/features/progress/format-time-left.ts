import type { TFunction } from "i18next";

const MINUTE = 60 * 1000;

/** The time left before a Life comes back, such as "4 h 12 min". Rounded up, so that it never says 0 minutes. */
export function formatTimeLeft(t: TFunction, timeLeft: number): string {
  const totalMinutes = Math.ceil(timeLeft / MINUTE);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) return t("lives.timeLeft.minutes", { minutes });
  if (minutes === 0) return t("lives.timeLeft.hours", { hours });
  return t("lives.timeLeft.hoursAndMinutes", { hours, minutes });
}
