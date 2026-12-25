import adamEn from "@/assets/prophet-stories/adam.en.json";
import adamFr from "@/assets/prophet-stories/adam.fr.json";
import alyasaEn from "@/assets/prophet-stories/alyasa.en.json";
import alyasaFr from "@/assets/prophet-stories/alyasa.fr.json";
import ayyubEn from "@/assets/prophet-stories/ayyub.en.json";
import ayyubFr from "@/assets/prophet-stories/ayyub.fr.json";
import daniyalEn from "@/assets/prophet-stories/daniyal.en.json";
import daniyalFr from "@/assets/prophet-stories/daniyal.fr.json";
import dawudEn from "@/assets/prophet-stories/dawud.en.json";
import dawudFr from "@/assets/prophet-stories/dawud.fr.json";
import dhulKiflEn from "@/assets/prophet-stories/dhul-kifl.en.json";
import dhulKiflFr from "@/assets/prophet-stories/dhul-kifl.fr.json";
import harunEn from "@/assets/prophet-stories/harun.en.json";
import harunFr from "@/assets/prophet-stories/harun.fr.json";
import hudEn from "@/assets/prophet-stories/hud.en.json";
import hudFr from "@/assets/prophet-stories/hud.fr.json";
import ibrahimEn from "@/assets/prophet-stories/ibrahim.en.json";
import ibrahimFr from "@/assets/prophet-stories/ibrahim.fr.json";
import idrisEn from "@/assets/prophet-stories/idris.en.json";
import idrisFr from "@/assets/prophet-stories/idris.fr.json";
import ilyasEn from "@/assets/prophet-stories/ilyas.en.json";
import ilyasFr from "@/assets/prophet-stories/ilyas.fr.json";
import isaEn from "@/assets/prophet-stories/isa.en.json";
import isaFr from "@/assets/prophet-stories/isa.fr.json";
import ishaqEn from "@/assets/prophet-stories/ishaq.en.json";
import ishaqFr from "@/assets/prophet-stories/ishaq.fr.json";
import ismailEn from "@/assets/prophet-stories/ismail.en.json";
import ismailFr from "@/assets/prophet-stories/ismail.fr.json";
import lutEn from "@/assets/prophet-stories/lut.en.json";
import lutFr from "@/assets/prophet-stories/lut.fr.json";
import musaEn from "@/assets/prophet-stories/musa.en.json";
import musaFr from "@/assets/prophet-stories/musa.fr.json";
import nuhEn from "@/assets/prophet-stories/nuh.en.json";
import nuhFr from "@/assets/prophet-stories/nuh.fr.json";
import salihEn from "@/assets/prophet-stories/salih.en.json";
import salihFr from "@/assets/prophet-stories/salih.fr.json";
import samuelEn from "@/assets/prophet-stories/samuel.en.json";
import samuelFr from "@/assets/prophet-stories/samuel.fr.json";
import shithEn from "@/assets/prophet-stories/shith.en.json";
import shithFr from "@/assets/prophet-stories/shith.fr.json";
import shuaybEn from "@/assets/prophet-stories/shuayb.en.json";
import shuaybFr from "@/assets/prophet-stories/shuayb.fr.json";
import sulaymanEn from "@/assets/prophet-stories/sulayman.en.json";
import sulaymanFr from "@/assets/prophet-stories/sulayman.fr.json";
import uzayrEn from "@/assets/prophet-stories/uzayr.en.json";
import uzayrFr from "@/assets/prophet-stories/uzayr.fr.json";
import yahyaEn from "@/assets/prophet-stories/yahya.en.json";
import yahyaFr from "@/assets/prophet-stories/yahya.fr.json";
import yaqubEn from "@/assets/prophet-stories/yaqub.en.json";
import yaqubFr from "@/assets/prophet-stories/yaqub.fr.json";
import yunusEn from "@/assets/prophet-stories/yunus.en.json";
import yunusFr from "@/assets/prophet-stories/yunus.fr.json";
import yushaEn from "@/assets/prophet-stories/yusha.en.json";
import yushaFr from "@/assets/prophet-stories/yusha.fr.json";
import yusufEn from "@/assets/prophet-stories/yusuf.en.json";
import yusufFr from "@/assets/prophet-stories/yusuf.fr.json";
import zakariyaEn from "@/assets/prophet-stories/zakariya.en.json";
import zakariyaFr from "@/assets/prophet-stories/zakariya.fr.json";
import type { Language } from "@/features/internationalization/languages";

import type { ProphetStory } from "./models/prophet-story";
import type { ProphetStoryResponse, RawProphetStory } from "./models/raw-prophet-story";
import { parseProphetStory } from "./parse-prophet-story";

// A Prophet Story exists in every language of the app: a new language does not compile without its files.
type Translations = Record<Language, RawProphetStory>;

// In the order of the app, which decides what opens next. The ids never change: the User's progress is kept under them.
const prophetStories: { id: string; translations: Translations }[] = [
  { id: "adam", translations: { en: adamEn, fr: adamFr } as Translations },
  { id: "shith", translations: { en: shithEn, fr: shithFr } as Translations },
  { id: "idris", translations: { en: idrisEn, fr: idrisFr } as Translations },
  { id: "nuh", translations: { en: nuhEn, fr: nuhFr } as Translations },
  { id: "hud", translations: { en: hudEn, fr: hudFr } as Translations },
  { id: "salih", translations: { en: salihEn, fr: salihFr } as Translations },
  { id: "ibrahim", translations: { en: ibrahimEn, fr: ibrahimFr } as Translations },
  { id: "ismail", translations: { en: ismailEn, fr: ismailFr } as Translations },
  { id: "ishaq", translations: { en: ishaqEn, fr: ishaqFr } as Translations },
  { id: "lut", translations: { en: lutEn, fr: lutFr } as Translations },
  { id: "yaqub", translations: { en: yaqubEn, fr: yaqubFr } as Translations },
  { id: "yusuf", translations: { en: yusufEn, fr: yusufFr } as Translations },
  { id: "ayyub", translations: { en: ayyubEn, fr: ayyubFr } as Translations },
  { id: "shuayb", translations: { en: shuaybEn, fr: shuaybFr } as Translations },
  { id: "musa", translations: { en: musaEn, fr: musaFr } as Translations },
  { id: "harun", translations: { en: harunEn, fr: harunFr } as Translations },
  { id: "yusha", translations: { en: yushaEn, fr: yushaFr } as Translations },
  { id: "samuel", translations: { en: samuelEn, fr: samuelFr } as Translations },
  { id: "dhul-kifl", translations: { en: dhulKiflEn, fr: dhulKiflFr } as Translations },
  { id: "dawud", translations: { en: dawudEn, fr: dawudFr } as Translations },
  { id: "sulayman", translations: { en: sulaymanEn, fr: sulaymanFr } as Translations },
  { id: "ilyas", translations: { en: ilyasEn, fr: ilyasFr } as Translations },
  { id: "alyasa", translations: { en: alyasaEn, fr: alyasaFr } as Translations },
  { id: "yunus", translations: { en: yunusEn, fr: yunusFr } as Translations },
  { id: "daniyal", translations: { en: daniyalEn, fr: daniyalFr } as Translations },
  { id: "uzayr", translations: { en: uzayrEn, fr: uzayrFr } as Translations },
  { id: "zakariya", translations: { en: zakariyaEn, fr: zakariyaFr } as Translations },
  { id: "yahya", translations: { en: yahyaEn, fr: yahyaFr } as Translations },
  { id: "isa", translations: { en: isaEn, fr: isaFr } as Translations },
];

// Simulates the backend, which does not serve Prophet Stories yet.
export async function fetchProphetStories(language: Language): Promise<ProphetStory[]> {
  const responses: ProphetStoryResponse[] = prophetStories.map(({ id, translations }) => ({
    id,
    ...translations[language],
  }));
  return responses.map(parseProphetStory);
}
