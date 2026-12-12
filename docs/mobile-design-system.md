# Mobile design system

The Mobile Client (`application/`) draws every screen from one theme and a small set of shared components, built from the mockups in `mockups/` (see `mockups.md`). Screens import components; components import the theme. Never hardcode a color, font size or spacing value in a screen.

## Theme

`application/src/shared/theme/`, imported as `@/shared/theme`:

- `colors.ts`: `palette` (cream, forest, gold, ink and danger scales of `mockups/src/styles.css`, plus Tailwind's reds), `colors` (named roles: `text`, `textMuted`, `onDark`, `goldRing`, `scrim`, …) and `withAlpha(hex, alpha)`
- `typography.ts`: `typography`, the named text styles (serif `figure` to `quote`, sans `bodyLarge` to `tab`), `fontWeights` and `fonts.serif`. The serif is Iowan Old Style on iOS and the system serif on Android: no font is bundled yet
- `spacing.ts`: `spacing` (4-point grid, with 12 and 20), `screenPadding` and `safeAreaGap`, the space kept between the safe-area insets and the content
- `radii.ts`, `shadows.ts` (`boxShadow` strings, inset included), `gradients.ts` (`backgroundImage` strings) and `motion.ts`

Gradients, shadows and rings use React Native's own `backgroundImage`, `boxShadow` and `outline*` styles: no gradient library.

## Adding to the system

Keep a view inside its screen until a second screen needs it, then move it to `features/<feature>/components/` or, if several features use it, to `shared/components/`. Add a variant to an existing component before adding a component.
