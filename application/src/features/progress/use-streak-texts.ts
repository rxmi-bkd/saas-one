import { useTranslation } from "react-i18next";

function getCountKey(days: number) {
  if (days === 0) return "none";
  return days === 1 ? "one" : "many";
}

// How a Streak is written, such as "12 days", and what a screen reader says for it.
export function useStreakTexts(streakDays: number) {
  const { t } = useTranslation();
  const days = t(`streak.days.${getCountKey(streakDays)}`, { count: streakDays });

  return { label: t("streak.label"), days, description: t("streak.description", { days }) };
}
