# Prophet Stories

The Mobile Client gets Prophet Stories from the backend. Until the backend serves them, `fetchProphetStories` simulates the response. For the meaning of Prophet Story, Episode, Step and the other terms, see [GLOSSARY.md](../GLOSSARY.md).

## Where things live

| What | Where |
|---|---|
| HTTP call (simulated for now) | `application/src/features/prophet-stories/prophet-stories-api.ts` |
| React Query options that load and cache them | `application/src/features/prophet-stories/prophet-stories-query.ts` |
| Prophet Stories served by the simulation, one file per language | `application/assets/prophet-stories/<id>.<language>.json` |
| Conversion into the domain model | `application/src/features/prophet-stories/parse-prophet-story.ts` |
| Which Episodes are done, current or locked | `application/src/features/prophet-stories/episode-states.ts` |
| Going through an Episode, from its first Step to its end | `application/src/features/episode/episode-run.ts` |
| What the User has finished | `application/src/features/progress/` |
| Checking a User's answer | `application/src/features/prophet-stories/is-correct-answer.ts` |
| Domain types and the raw JSON format | `application/src/features/prophet-stories/models/` |
| Order, ids and names of the Prophet Stories | `prompts/prophets.txt` |
| Prompts that generate Prophet Story files | `prompts/storyteller.md`, `prompts/narrative_architect.md`, `prompts/translator.md` |
| Which Prophet Story tells an event that several prophets share | `prompts/shared_events.md` |
| Accounts the files are made from, with their references | `prompts/stories/<id>.md` |

## Fetching Prophet Stories

```ts
const { data: prophetStories } = useQuery(prophetStoriesQuery(language));
```

- Screens load Prophet Stories through React Query, with `prophetStoriesQuery(language)`. It calls `fetchProphetStories(language)`, which returns a `ProphetStory[]`, already converted into the domain model.
- **Response:** each item is a Prophet Story exactly as `narrative_architect.md` produces it (`RawProphetStory` in `models/raw-prophet-story.ts`), plus an `id` (`ProphetStoryResponse`).
- **Identifier:** the `id` does not come from the file. It never changes, even when the title does, because the User's progress is kept under it.
- **Language:** Prophet Stories are asked for in the language of the app, and each language is cached on its own. Changing it loads them again and leaves the progress alone. `useProphetStoriesWithProgress` does this for the screens.
- **Translations:** every Prophet Story exists in every language of the app, under the same `id`. Only the words change: the Episodes, the Steps, the order of the options and the right answers are the same, because progress is a number of Episodes. `prophet-stories.test.ts` checks it. There is no fallback to another language.
- **Wording:** God is called "Allah" in every language, and people keep their Arabic names (Hawwa, Qabil, Habil). "ﷺ" follows the name of the Prophet Muhammad, and no other prophet's.
- **Mockups:** `mockups/src/app/prophet-stories/` holds copies of Adam's files only: change both.
- **Simulation:** `prophet-stories-api.ts` lists the files in the order of the app. When the backend serves Prophet Stories, replace it with a `backend.get<ProphetStoryResponse[]>` call, then delete `application/assets/prophet-stories/`.
- Check a User's answer with `isCorrectAnswer(interaction, answer)`.

## Going through an Episode

```ts
const { data } = useProphetStoriesWithProgress();
const episodeRun = startEpisode({ ...data, prophetStoryId, episodeIndex }); // null when the Episode cannot start
```

- `startEpisode` returns a store holding the current Step, the answer and the number of right answers, with the two actions of the screen: `pressOption(optionIndex)` and `continueFrom(stepIndex)`. It stays in memory only, so an Episode left midway starts again from its first Step.
- Finishing the last Step completes the run and calls `finishEpisode`, which opens the next Episode, counts for the Streak and takes a Life, all in one change. The Episode is complete even when that was the last Life. A done Episode gone through again costs one too, and an Episode left before its end costs only its wrong answers. Progress is kept on the phone for each User.
- A wrong answer takes a Life at once. When it was the last one, continuing ends the Episode with the status `outOfLives`.
- Without any Life, `startEpisode` returns null until one comes back. Progress keeps a count and the start of the current wait: `getHeldLives(lives, now)` gives the Lives held now and the time left, with `now` from `useNow` on a screen.
- A choice is checked as soon as an option is pressed. In a chronology, `pressOption` numbers the event, or removes its number and shifts the later ones down. Pressing the last event checks the answer. `getOptionMarks` and `getEventPlaces` say how each option shows.
- The Episode and its end are states of one route, `/episodes/[prophetStoryId]/[episodeNumber]`, with Episodes numbered from 1. An Episode that cannot start leads to Home.
- Tests go through these same actions, then read the run and the progress: see `episode-run.test.ts`, `lives.test.ts` and `progress.test.ts`.

## JSON format and domain model

`parseProphetStory` converts a `ProphetStoryResponse` into the domain model:

| JSON | Domain model |
|---|---|
| `id` | `ProphetStory.id` |
| `storyTitle` | `ProphetStory.title` |
| `numberOfEpisodes`, `episodeId`, step `index` | dropped (array position gives the order) |
| step `type` | `Step.kind` |
| `lessonTitle` | `Lesson.title` |
| `correctAnswer` (number), for anticipation / motivation / contrast | `ChoiceInteraction.correctOption` |
| `correctAnswer` (array), for chronology | `ChronologyInteraction.correctOrder` |

`correctOrder` lists **option indices in chronological order**: `[1, 2, 0]` means option 1 happens first, then option 2, then option 0. A User's chronology answer has the same shape.

## Adding a Prophet Story

1. Add it to `prompts/prophets.txt`, and to `prompts/shared_events.md` if it shares events with another one. Added before a Prophet Story that Users have started, it locks what they have not finished there until they finish the new one.
2. Write its account in `prompts/stories/<id>.md` with `storyteller.md`, and check every reference at its source.
3. Turn it into `<id>.fr.json` with `narrative_architect.md`, then into `<id>.en.json` with `translator.md`.
4. List both files in `prophet-stories-api.ts`, in the same place as in `prophets.txt`.
5. Run `npm test`: `prophet-story-files.test.ts` checks the structure of every file.

## No validation at runtime

Responses are trusted to follow the `ProphetStoryResponse` format. `parseProphetStory` only converts them and checks nothing, so a response that breaks the format fails in an unpredictable way at runtime.
