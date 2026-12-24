import { type Lives, MAX_LIVES } from "./models/progress";

const LIFE_WAIT = 5 * 60 * 60 * 1000;

/** What the User holds at a given moment. */
export type HeldLives = {
  count: number;
  /** The milliseconds left before the next Life comes back, null when the User holds them all. */
  nextLifeIn: number | null;
};

// No time has passed when the clock is behind the start of the wait: it was set back, or a page read it just before the
// User lost a Life.
function getElapsed({ waitStartedAt }: Lives, now: number): number {
  return Math.max(0, now - waitStartedAt);
}

/** The Lives held now, with the ones that came back since the wait started, and the time left before the next one. */
export function getHeldLives(lives: Lives, now: number): HeldLives {
  const elapsed = getElapsed(lives, now);
  const count = Math.min(MAX_LIVES, lives.count + Math.floor(elapsed / LIFE_WAIT));
  return { count, nextLifeIn: count === MAX_LIVES ? null : LIFE_WAIT - (elapsed % LIFE_WAIT) };
}

/** The Lives once one is lost. A wait already running goes on, with what has passed of it. */
export function withoutOneLife(lives: Lives, now: number): Lives {
  const { count } = getHeldLives(lives, now);
  const waitStartedAt = count === MAX_LIVES ? now : lives.waitStartedAt + (count - lives.count) * LIFE_WAIT;
  return { count: Math.max(0, count - 1), waitStartedAt };
}
