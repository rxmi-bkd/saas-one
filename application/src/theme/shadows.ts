import { palette, withOpacity } from "./colors";

// The soft shadow under what is raised above the page: buttons, cards and discs.
export function raisedShadow(color: string, opacity: number): string {
  return `0 10px 15px -3px ${withOpacity(color, opacity)}`;
}

// The thick lower edge of a row that can be pressed.
export function edgeShadow(color: string): string {
  return `0 2px 0 ${color}`;
}

// The relief of a gold medallion or banner: lit from above, with a thick lower edge and a soft shadow.
const goldRelief = [
  `inset 0 2px 0 ${withOpacity(palette.white, 0.55)}`,
  `inset 0 -3px 0 ${withOpacity(palette.black, 0.12)}`,
  `0 3px 0 ${palette.gold600}`,
  `0 10px 24px ${withOpacity(palette.black, 0.35)}`,
].join(", ");

export const shadows = {
  goldRelief,
  goldReliefGlowing: `${goldRelief}, 0 0 24px ${withOpacity(palette.gold400, 0.55)}`,
  dangerRelief: [
    `inset 0 2px 0 ${withOpacity(palette.white, 0.35)}`,
    `inset 0 -3px 0 ${withOpacity(palette.black, 0.15)}`,
    `0 3px 0 ${palette.danger800}`,
    `0 10px 24px ${withOpacity(palette.black, 0.35)}`,
  ].join(", "),
  forestRelief: [
    `inset 0 1px 0 ${withOpacity(palette.white, 0.08)}`,
    `0 3px 0 ${withOpacity(palette.black, 0.25)}`,
    `0 8px 18px ${withOpacity(palette.black, 0.25)}`,
  ].join(", "),
  // Lights a thin gold bar from above.
  shine: `inset 0 1px 0 ${withOpacity(palette.white, 0.55)}`,
  // Under a cream card laid on a forest page.
  card: `0 10px 24px ${withOpacity(palette.black, 0.35)}`,
  // Above a sheet pinned to the bottom of the page.
  sheet: `0 -10px 30px ${withOpacity(palette.black, 0.35)}`,
  // Under a card that opens over the page.
  overlay: `0 20px 50px ${withOpacity(palette.black, 0.45)}`,
} as const;
