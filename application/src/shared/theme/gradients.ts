import { palette, withAlpha } from "./colors";

export const gradients = {
  forestScreen: `linear-gradient(to bottom, ${palette.forest600}, ${palette.forest700}, ${palette.forest800})`,
  creamScreen: `linear-gradient(to bottom, ${palette.cream50}, ${palette.cream100})`,
  goldButton: `linear-gradient(to bottom, ${palette.gold300}, ${palette.gold400}, ${palette.gold500})`,
  goldMedallion: `linear-gradient(to bottom, ${palette.gold200}, ${palette.gold300}, ${palette.gold500})`,
  goldMedallionDeep: `linear-gradient(to bottom, ${palette.gold400}, ${palette.gold500}, ${palette.gold600})`,
  dangerMedallion: `linear-gradient(to bottom, ${palette.danger400}, ${palette.danger500}, ${palette.danger700})`,
  forestBadge: `linear-gradient(to bottom right, ${palette.forest600}, ${palette.forest800})`,
  dangerBadge: `linear-gradient(to bottom right, ${palette.danger600}, ${palette.danger800})`,
  goldProgress: `linear-gradient(to right, ${palette.gold300}, ${palette.gold500})`,
  goldGlow: `radial-gradient(circle, ${withAlpha(palette.gold400, 0.3)} 0%, ${withAlpha(palette.gold400, 0)} 70%)`,
} as const;
