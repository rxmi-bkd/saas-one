# Prophet Stories

The Mobile Client gets Prophet Stories from the backend. Until the backend serves them, `fetchProphetStories` simulates the response. For the meaning of Prophet Story, Episode, Step and the other terms, see [GLOSSARY.md](../GLOSSARY.md).

## Where things live

| What | Where |
|---|---|
| HTTP call (simulated for now) | `application/src/features/prophet-stories/prophet-stories-api.ts` |
| Prophet Story served by the simulation | `application/assets/prophet-stories/adam.fr.json` |
| Conversion into the domain model | `application/src/features/prophet-stories/parse-prophet-story.ts` |
| Checking a User's answer | `application/src/features/prophet-stories/is-correct-answer.ts` |
| Domain types and the raw JSON format | `application/src/features/prophet-stories/models/` |
| Prompts that generate Prophet Story files | `prompts/storyteller.md`, `prompts/narrative_architect.md` |

## Fetching Prophet Stories

```ts
const response = await fetchProphetStories();
const prophetStories = response.data.map(parseProphetStory);
```

- `fetchProphetStories()` returns an `AxiosResponse<RawProphetStory[]>`. Each item is a Prophet Story exactly as `narrative_architect.md` produces it (`RawProphetStory` in `models/raw-prophet-story.ts`).
- **Simulation:** for now it always resolves with `[adam.fr.json]`. When the backend serves Prophet Stories, replace its body with a `backend.get` call, then delete `application/assets/prophet-stories/`.
- Check a User's answer with `isCorrectAnswer(interaction, answer)`.

## JSON format and domain model

`parseProphetStory` converts a `RawProphetStory` into the domain model:

| JSON | Domain model |
|---|---|
| `storyTitle` | `ProphetStory.title` |
| `numberOfEpisodes`, `episodeId`, step `index` | dropped (array position gives the order) |
| step `type` | `Step.kind` |
| `lessonTitle` | `Lesson.title` |
| `correctAnswer` (number), for anticipation / motivation / contrast | `ChoiceInteraction.correctOption` |
| `correctAnswer` (array), for chronology | `ChronologyInteraction.correctOrder` |

`correctOrder` lists **option indices in chronological order**: `[1, 2, 0]` means option 1 happens first, then option 2, then option 0. A User's chronology answer has the same shape.

## No validation

Responses are trusted to follow the `RawProphetStory` format. `parseProphetStory` only converts them and checks nothing, so a response that breaks the format fails in an unpredictable way at runtime.
