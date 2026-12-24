import adamFr from "@/assets/prophet-stories/adam.fr.json";

import type { ProphetStory } from "./models/prophet-story";
import type { ProphetStoryResponse } from "./models/raw-prophet-story";
import { parseProphetStory } from "./parse-prophet-story";

// Simulates the backend, which does not serve Prophet Stories yet.
export async function fetchProphetStories(): Promise<ProphetStory[]> {
  const responses = [{ id: "adam", ...adamFr }] as ProphetStoryResponse[];
  return responses.map(parseProphetStory);
}
