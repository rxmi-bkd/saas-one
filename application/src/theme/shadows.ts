import { withOpacity } from "./colors";

// The soft shadow under what is raised above the page: buttons, cards and discs.
export function raisedShadow(color: string, opacity: number): string {
  return `0 10px 15px -3px ${withOpacity(color, opacity)}`;
}
