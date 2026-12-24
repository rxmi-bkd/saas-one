import adamEn from "@/assets/prophet-stories/adam.en.json";
import adamFr from "@/assets/prophet-stories/adam.fr.json";
import nuhEn from "@/assets/prophet-stories/nuh.en.json";
import nuhFr from "@/assets/prophet-stories/nuh.fr.json";
import type { Language } from "@/features/internationalization/languages";

import type { ProphetStory } from "./models/prophet-story";
import type { ProphetStoryResponse, RawProphetStory } from "./models/raw-prophet-story";
import { parseProphetStory } from "./parse-prophet-story";

// A Prophet Story exists in every language of the app: a new language does not compile without its files.
type Translations = Record<Language, RawProphetStory>;

// In the order of the app, which decides what opens next. The ids never change: the User's progress is kept under them.
const prophetStories: { id: string; translations: Translations }[] = [
  { id: "adam", translations: { en: adamEn, fr: adamFr } as Translations },
  { id: "nuh", translations: { en: nuhEn, fr: nuhFr } as Translations },
];

// Simulates the backend, which does not serve Prophet Stories yet.
export async function fetchProphetStories(language: Language): Promise<ProphetStory[]> {
  const responses: ProphetStoryResponse[] = prophetStories.map(({ id, translations }) => ({
    id,
    ...translations[language],
  }));
  return responses.map(parseProphetStory);
}
