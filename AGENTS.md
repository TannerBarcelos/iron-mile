This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## iPhone Duo (first-class target)

Every screen must work on the folded and unfolded iPhone Duo, and keep working when it is opened or closed while the app runs. Treat Expo and Apple developer docs as the sources for this.

- Wrap screens in `Screen` (`src/components/screen.tsx`), or follow what it does.
- Lay out from available space and size classes. Never branch on device model, orientation or screen size, and don't read `Dimensions.get('screen')` for layout.
- Don't assume where the tab bar is or that left and right insets match. No hard-coded tab bar heights.
- Don't lock orientation. The unfolded display ignores the lock.
- Use `NativeTabs` and `Stack` so iOS places the bars. Give toolbar and tab items both an icon and a title.
- For two-pane layouts, use `ArrangementView` from `@expo/ui/swift-ui` (iOS 27.1+).
- `expo-hinge` is for interactions and effects, not for layout.
- Test on the iPhone Duo simulator, folded and unfolded, as well as a regular iPhone.

Docs: https://developer.apple.com/videos/play/tech-talks/111461/ and https://expo.dev/changelog/sdk-58

## Design prototypes

Design references live in `design/prototypes/`. Read `design/prototypes/README.md` first.

- The "Ironmile decision log" page in Craft is the source for decisions. If a prototype disagrees with it, go by Craft.
- These are references only. Never import or bundle them into the app.
- There is one prototype, `design/prototypes/ironmile`. Change it in place instead of adding another beside it.
- Titanium × Ember is the official look. Take colors from `design/prototypes/ironmile/themes.js`.

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
