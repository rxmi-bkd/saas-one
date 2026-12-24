import type { Episode } from "./models/episode";
import type { ProphetStory } from "./models/prophet-story";
import type {
  ProphetStoryResponse,
  RawChoiceInteraction,
  RawChronologyInteraction,
  RawEpisode,
  RawLesson,
  RawNarration,
  RawStep,
} from "./models/raw-prophet-story";
import type { ChoiceInteraction, ChronologyInteraction, Lesson, Narration, Step } from "./models/step";

export function parseProphetStory(raw: ProphetStoryResponse): ProphetStory {
  const prophetStory: ProphetStory = {
    id: raw.id,
    title: raw.storyTitle,
    episodes: raw.episodes.map(toEpisode),
  };
  return prophetStory;
}

function toEpisode(raw: RawEpisode): Episode {
  const episode: Episode = {
    title: raw.title,
    hook: raw.hook,
    steps: raw.steps.map(toStep),
  };
  return episode;
}

function toStep(raw: RawStep): Step {
  switch (raw.type) {
    case "narration":
      return toNarration(raw);
    case "lesson":
      return toLesson(raw);
    case "interaction":
      return raw.mechanism === "chronology" ? toChronologyInteraction(raw) : toChoiceInteraction(raw);
  }
}

function toNarration(raw: RawNarration): Narration {
  const narration: Narration = {
    kind: "narration",
    text: raw.text,
  };
  return narration;
}

function toChoiceInteraction(raw: RawChoiceInteraction): ChoiceInteraction {
  const interaction: ChoiceInteraction = {
    kind: "interaction",
    mechanism: raw.mechanism,
    question: raw.question,
    options: raw.options,
    correctOption: raw.correctAnswer,
    explanation: raw.explanation,
  };
  return interaction;
}

function toChronologyInteraction(raw: RawChronologyInteraction): ChronologyInteraction {
  const interaction: ChronologyInteraction = {
    kind: "interaction",
    mechanism: raw.mechanism,
    question: raw.question,
    options: raw.options,
    correctOrder: raw.correctAnswer,
    explanation: raw.explanation,
  };
  return interaction;
}

function toLesson(raw: RawLesson): Lesson {
  const lesson: Lesson = {
    kind: "lesson",
    title: raw.lessonTitle,
    moral: raw.moral,
  };
  return lesson;
}
