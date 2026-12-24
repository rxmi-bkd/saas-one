import { useEffect } from "react";

import { type HeldLives, getHeldLives } from "./lives";
import type { Lives } from "./models/progress";
import { settleLives } from "./progress-actions";

/** The Lives to show at the time of the page, from `useNow`. The ones that came back are stored as they show. */
export function useHeldLives(lives: Lives, now: number): HeldLives {
  useEffect(() => settleLives(), [lives, now]);

  return getHeldLives(lives, now);
}
