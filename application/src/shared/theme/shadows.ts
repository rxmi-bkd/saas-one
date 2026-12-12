import { palette, withAlpha } from "./colors";

const MEDALLION_BEVEL = `inset 0 2px 0 ${withAlpha(palette.white, 0.55)}, inset 0 -3px 0 ${withAlpha(palette.black, 0.12)}`;
const DROP = `0 10px 24px ${withAlpha(palette.black, 0.35)}`;

export const shadows = {
  medallion: `${MEDALLION_BEVEL}, 0 3px 0 ${palette.gold600}`,
  medallionRaised: `${MEDALLION_BEVEL}, 0 3px 0 ${palette.gold600}, ${DROP}`,
  dangerMedallionRaised: `inset 0 2px 0 ${withAlpha(palette.white, 0.35)}, inset 0 -3px 0 ${withAlpha(palette.black, 0.15)}, 0 3px 0 ${palette.danger800}, ${DROP}`,
  lockedStep: `inset 0 1px 0 ${withAlpha(palette.white, 0.08)}, 0 3px 0 ${withAlpha(palette.black, 0.25)}, 0 8px 18px ${withAlpha(palette.black, 0.25)}`,
  progressFill: `inset 0 1px 0 ${withAlpha(palette.white, 0.55)}`,
  darkCard: DROP,
  lightCard: `0 10px 15px ${withAlpha(palette.forest800, 0.05)}`,
  choiceRow: `0 6px 16px ${withAlpha(palette.black, 0.25)}`,
  dialog: `0 20px 50px ${withAlpha(palette.black, 0.45)}`,
  sheet: `0 -10px 30px ${withAlpha(palette.black, 0.35)}`,
  primaryButton: `0 10px 15px ${withAlpha(palette.forest700, 0.25)}`,
  dangerButton: `0 10px 15px ${withAlpha(palette.danger700, 0.25)}`,
  badge: `0 10px 15px ${withAlpha(palette.forest800, 0.2)}`,
  dangerBadge: `0 10px 15px ${withAlpha(palette.danger800, 0.2)}`,
  backButtonLight: `0 1px 2px ${withAlpha(palette.black, 0.05)}`,
  logo: `0 25px 50px ${withAlpha(palette.forest800, 0.4)}`,
} as const;
