import { palette, withOpacity } from "./colors";

export const gradients = {
  forest: `linear-gradient(to bottom, ${palette.forest600}, ${palette.forest700}, ${palette.forest800})`,
  cream: `linear-gradient(to bottom, ${palette.cream50}, ${palette.cream100})`,
  danger: `linear-gradient(to bottom, ${palette.danger600}, ${palette.danger800})`,
  dangerBright: `linear-gradient(to bottom, ${palette.danger400}, ${palette.danger500}, ${palette.danger700})`,
  gold: `linear-gradient(to bottom, ${palette.gold300}, ${palette.gold400}, ${palette.gold500})`,
  goldDeep: `linear-gradient(to bottom, ${palette.gold400}, ${palette.gold500}, ${palette.gold600})`,
  goldBright: `linear-gradient(to bottom, ${palette.gold200}, ${palette.gold300}, ${palette.gold500})`,
  // Laid over the top of what scrolls on a forest page, so that it fades out instead of being cut.
  forestFade: `linear-gradient(to bottom, ${palette.forest600}, ${withOpacity(palette.forest600, 0)})`,
} as const;
