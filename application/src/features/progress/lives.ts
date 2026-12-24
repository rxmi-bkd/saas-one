import { type Lives, MAX_LIVES } from "./models/progress";

const LIFE_WAIT = 5 * 60 * 60 * 1000;

/** What the User holds at a given moment. */
export type HeldLives = {
  count: number;
  /** The milliseconds left before the next Life comes back, null when the User holds them all. */
  nextLifeIn: number | null;
};

/**
 * The Lives with the ones that came back since the wait started, or the same object when nothing changed. A wait that
 * starts after `now` starts again from it: the clock was set back, and the User would wait more than 5 hours.
 */
export function withReturnedLives(lives: Lives, now: number): Lives {
  const { count, waitStartedAt } = lives;
  if (count === MAX_LIVES) return lives;
  if (now < waitStartedAt) return { count, waitStartedAt: now };

  const returnedCount = Math.min(MAX_LIVES - count, Math.floor((now - waitStartedAt) / LIFE_WAIT));
  if (returnedCount === 0) return lives;
  return { count: count + returnedCount, waitStartedAt: waitStartedAt + returnedCount * LIFE_WAIT };
}

/** The Lives held now and the time left before the next one. */
export function getHeldLives(lives: Lives, now: number): HeldLives {
  const { count, waitStartedAt } = withReturnedLives(lives, now);
  return { count, nextLifeIn: count === MAX_LIVES ? null : LIFE_WAIT - (now - waitStartedAt) };
}

/** The Lives once one is lost. A wait already running goes on, with what has passed of it. */
export function withoutOneLife(lives: Lives, now: number): Lives {
  const { count, waitStartedAt } = withReturnedLives(lives, now);
  return { count: Math.max(0, count - 1), waitStartedAt: count === MAX_LIVES ? now : waitStartedAt };
}
