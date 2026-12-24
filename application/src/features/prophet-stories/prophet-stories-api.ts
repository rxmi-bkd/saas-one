import adamEn from "@/assets/prophet-stories/adam.en.json";
import adamFr from "@/assets/prophet-stories/adam.fr.json";
import type { Language } from "@/features/internationalization/languages";

import type { ProphetStory } from "./models/prophet-story";
import type { ProphetStoryResponse, RawProphetStory } from "./models/raw-prophet-story";
import { parseProphetStory } from "./parse-prophet-story";

// A Prophet Story exists in every language of the app: a new language does not compile without its file.
const adam = { en: adamEn, fr: adamFr } as Record<Language, RawProphetStory>;

// Simulates the backend, which does not serve Prophet Stories yet.
export async function fetchProphetStories(language: Language): Promise<ProphetStory[]> {
  const responses: ProphetStoryResponse[] = [{ id: "adam", ...adam[language] }];
  return responses.map(parseProphetStory);
}
