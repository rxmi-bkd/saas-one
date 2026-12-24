This is the Mobile Client: an Expo/React Native app for iOS and Android.

## Expo has changed: do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt, an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

- Add packages with `npx expo install <package>`, which picks the version made for the SDK.
- Before declaring a task done, run `npm run format:check`, `npm run lint:check`, `npm run typecheck` and `npm test`.
- `ios/` and `android/` are generated and ignored by git. Configure native behavior in `app.json` and config plugins.
- The app needs a development build (`npm run ios:device`, `npm run android:device`), not Expo Go. Make a new one after changing a native dependency or `app.json`.
- `npm run dev:progress` shows the progress kept on the connected Android device, and changes it with `-- --lives 5 --episodes 3 --streak 7`. It stops the app first.
- Worklets, Gesture Handler, `expo-font`, `expo-linking` and `expo-constants` are not imported by our code, but other packages need them.

## Conventions

These win over the Expo skills wherever they disagree.

### Structure

- One folder per feature, in `src/features/<feature>/`: `screens/`, `components/` and `models/`, next to its API functions, queries, mutations, store and rules. A component used by a single feature lives there.
- Code shared by features goes in `src/components`, `hooks`, `api`, `theme` or `utils`. `src/constants.ts` holds the configuration read from the environment, such as the server addresses.
- `src/app/` holds only routes. A screen's route file just re-exports the screen of a feature; navigator options go in `_layout.tsx`.

### Styles

- Write one-off styles inline, even long ones. Variants and styles used more than once are plain objects typed `ViewStyle` or `Record<Variant, ViewStyle>`, above the component. This replaces `StyleSheet.create`; `StyleSheet.absoluteFill` is fine.
- The React Compiler memoizes: add no `useMemo` or `useCallback`.
- Take colors, spacing, radii, rings, gradients and shadows from `@/theme`. The brand palette replaces the system colors (`Color`, `PlatformColor`), and the app is light only.
- Write text with `Text` from `@/components/text` and a named `variant`. A text input or a native header takes `textStyles.<name>` through its style. Add a named style rather than setting a font size on a screen.

### Interface

- Navigation is native: `NativeTabs`, and the `Stack` header with its back button. Cream pages take their header from `useCreamHeaderOptions`, with a title of the standard size: large titles break on its opaque background.
- Set header options through `Stack.Screen`. `Stack.Toolbar` throws on Android here, because it needs `@expo/ui`.
- Rows are `ListCard` and `ListRow`, and form fields are `FormTextInput`. `@expo/ui` is not installed: its rows cannot take the brand colors on iOS.
- Generic icons go through `Icon`, which pairs an SF Symbol with a Material Symbol. Brand drawings (logo, ornament, onboarding figures) are SVG components.
- Pages with fields scroll through `FormScrollView`, which `CreamLayout` and `OnboardingLayout` with `isForm` already use.
- `useAnnouncement` and a live region make screen readers say what appears without taking the focus, as `ErrorMessage` does.
- A card that opens over the page is a `ModalCard`, which handles the cross and Android's back button.
- Motion uses Reanimated, and is left out when `useReducedMotion` says so.
- Text that opens another screen is a `TextLink`: the `Link` of Expo Router cannot show that it is pressed.
- Every `Pressable` shows that it is pressed and has an accessibility role. Touch targets are at least 48, except for links inside a sentence.

### Data

- Requests go through `backend` (`src/api/backend.ts`), built on `expo/fetch`. API functions return the data itself; failures are an `ApiError` or a `NetworkError`, which each screen maps to its own error keys with `mapApiError`.
- React Query owns server data: the User lives in `currentUserQuery`. The auth store holds only the sign-in state and its actions. The User's id is kept on the phone beside the Access Token, only for Account Deletion to know whose progress to erase. Forms submit through mutations built on `useSubmitMutation`, which sends one request however often the button is tapped.
- The User's progress lives in `progressQuery`, and changes only through the actions of `src/features/progress/progress-actions.ts`, which also erases it. `progress-storage.ts` is the only file that knows it is kept on the phone, with AsyncStorage, under the User's id: signing out leaves it there, and Account Deletion erases it. A new kind of progress is one more field of `progressSchema`, whose `catch` gives its value for a new User and for progress stored before it existed. An Episode being gone through is a store of its own, made by `startEpisode` each time its screen opens and gone with it.

### Tests

- Tests fake only the edges: `fakeNetwork` (which replaces `expo/fetch`), `fakeSecureStore` and `fakeAsyncStorage`, all in `src/testing/` and installed for every test by `setup-tests.ts`. A request without a `fakeNetwork.respond(...)` fails the test.
- Call the API functions and store actions the app uses, and check the requests sent, the data, the errors or the resulting state.
- A test sits next to the module it covers. Screens have no automated tests: list what to check on devices in the pull request.
