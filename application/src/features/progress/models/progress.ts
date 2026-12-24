import { z } from "zod";

const streakSchema = z.object({
  /** How many days in a row, up to `lastDay`. */
  days: z.int().positive(),
  /** The last day the User finished an Episode, such as "2026-05-12": a calendar day in the phone's time zone. */
  lastDay: z.string(),
});

export type Streak = z.infer<typeof streakSchema>;

/**
 * What a User keeps from one Episode to the next. `catch` gives each field the value it has for a new User, which also
 * stands in for a field that cannot be read or was stored before that field existed.
 */
export const progressSchema = z.object({
  /** How many Episodes the User has finished in each Prophet Story, by its id. */
  finishedEpisodes: z.record(z.string(), z.int().nonnegative()).catch({}),
  /** The Streak at the last finished Episode, null before the first one. `getStreakDays` tells if it still stands. */
  streak: streakSchema.nullable().catch(null),
});

export type Progress = z.infer<typeof progressSchema>;
