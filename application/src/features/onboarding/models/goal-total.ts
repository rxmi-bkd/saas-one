import type { DailyGoal } from "./daily-goal";

export const GOAL_PERIODS = ["week", "month", "year"] as const;

export type GoalPeriod = (typeof GOAL_PERIODS)[number];

export type GoalTotal = {
  period: GoalPeriod;
  hours: number;
  minutes: number;
  steps: number;
};

const DAYS_IN: Record<GoalPeriod, number> = { week: 7, month: 30, year: 365 };

const MINUTES_PER_STEP = 5;
const MINUTES_PER_HOUR = 60;

// From this many hours on, leftover minutes are noise, so the time is rounded to whole hours.
const WHOLE_HOURS_FROM = 10;

// What a Daily Goal adds up to over a period: the time spent and the steps done.
export function getGoalTotal(dailyGoal: DailyGoal, period: GoalPeriod): GoalTotal {
  const totalMinutes = dailyGoal * DAYS_IN[period];
  const steps = Math.round(totalMinutes / MINUTES_PER_STEP);
  const totalHours = totalMinutes / MINUTES_PER_HOUR;

  const isRoundedToHours = totalHours >= WHOLE_HOURS_FROM;
  const hours = isRoundedToHours ? Math.round(totalHours) : Math.floor(totalHours);
  const minutes = isRoundedToHours ? 0 : totalMinutes % MINUTES_PER_HOUR;

  const total: GoalTotal = { period, hours, minutes, steps };
  return total;
}
