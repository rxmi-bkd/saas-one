# Prompt: reusable UI elements for `application/`

Prompt to run later. It analyzes the Angular mockups and lists the reusable elements to implement in the Expo app.

````text
Analyze the Angular mockups in `mockups/` and produce a breakdown of the reusable UI elements I need to implement in `application/` (Expo / React Native, Expo Router).

Scope
- Read all of `mockups/src/app/screens/**` (every .ts and .html), `mockups/src/styles.css`, `mockups/src/app/galleries/**` and any shared component folder (e.g. `onboarding-page`, `choice-row`).
- Use `docs/mockups.md` only as a hint; the code is the source of truth. Flag any place where the doc and the code disagree.
- Ignore mockup-only chrome: `iphone-frame` (status bar, Dynamic Island, home indicator), `app-icons`, the galleries and the gallery switch. They are not part of the app.
- Read `application/AGENTS.md`, `application/package.json` and `application/src/**` so you know what already exists (auth screens, language picker, i18n, shared/api) and what stack is available. Check the Expo SDK docs for anything you recommend (animations, gradients, SVG, haptics, safe area).

What to produce
1. Design tokens: colors (cream/forest/gold/ink scales), typography (serif titles, sizes, weights), spacing, radii, shadows, gradients. Say how each maps to `application/` (theme file, fonts to load).
2. Shared components, deduplicated. For each one give:
   - name and proposed path in `application/src/shared/components/` or `application/src/features/<feature>/components/`
   - purpose and the screens that use it (list the screen names and count them)
   - props/variants/states you can infer (e.g. selected, disabled, loading, error, light/dark)
   - near-duplicates that should be merged, and where the screens differ only by content
   - React Native considerations (gradients, SVG, animation such as `animate-halo`, keyboard handling, safe areas, scroll)
3. Layout templates: page scaffolds shared by several screens (e.g. onboarding page: gradient + back button + title + subtitle + pinned CTA). Say which screens use which scaffold.
4. Screen-specific parts that should NOT be extracted (used once) and stay inside the screen.
5. A usage matrix: elements as rows, screens as columns.
6. A build order: tokens, then primitives (button, input, text), then composites (choice row, tile, step medallion), then templates, then screens. Mark which parts are already covered by existing code in `application/`.
7. Open questions and risks (missing assets, fonts, icons, copy that needs i18n keys in `fr.ts`/`en.ts`, screens that need backend support).

Rules
- Do not write or modify any code yet; output the analysis only, as a Markdown table plus short notes.
- Follow the repo conventions in `CLAUDE.md` (docs in `docs/` stay in sync; if you propose a new doc, say which file).
- Be concise: no restating of the mockup code, reference files as `path:line`.
````
