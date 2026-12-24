import { z } from "zod";

/**
 * What a User keeps from one Episode to the next. `catch` gives each field the value it has for a new User, which also
 * stands in for a field that cannot be read or was stored before that field existed.
 */
export const progressSchema = z.object({
  /** How many Episodes the User has finished in each Prophet Story, by its id. */
  finishedEpisodes: z.record(z.string(), z.int().nonnegative()).catch({}),
});

export type Progress = z.infer<typeof progressSchema>;
