import type { Episode } from "./episode";

export type ProphetStory = {
  /** Never changes, unlike the title: the User's progress is kept under it. */
  id: string;
  title: string;
  episodes: Episode[];
};
