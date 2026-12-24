import { z } from "zod";

/** The most Lives a User can hold, and how many a new one has. */
export const MAX_LIVES = 5;

const livesSchema = z.object({
  /** The Lives held when the current wait started. The ones that came back since are not counted. */
  count: z.int().min(0).max(MAX_LIVES),
  /** When the wait for the next Life started, in milliseconds. It means nothing while the User holds all their Lives. */
  waitStartedAt: z.int().nonnegative(),
});

/**
 * What a User keeps from one Episode to the next. `catch` gives each field the value it has for a new User, which also
 * stands in for a field that cannot be read or was stored before that field existed.
 */
export const progressSchema = z.object({
  /** How many Episodes the User has finished in each Prophet Story, by its id. */
  finishedEpisodes: z.record(z.string(), z.int().nonnegative()).catch({}),
  /** What the User holds now is computed from it by `getHeldLives`. */
  lives: livesSchema.catch({ count: MAX_LIVES, waitStartedAt: 0 }),
});

export type Lives = z.infer<typeof livesSchema>;

export type Progress = z.infer<typeof progressSchema>;
