# Ironmile prototypes

Clickable web pages and sketches that explore how Ironmile could look and work. They are design references. None of this is app code, and nothing in the app should import it.

**Decisions live in Craft, not here.** Read the "Ironmile design log" page first (Craft page id `42d50087-a0a0-7d8d-4810-1155166376f3`). It says what is decided, what is good for now and what is still open. Colors, type and theme rules are on "Ironmile design language and UI framework" (`0a1071ce-68b5-e24f-c420-10c48b5b7484`). If a prototype and Craft disagree, go by Craft.

## How to use these

- Open a folder's `index.html` in a browser. Keep the files in a folder together, because some pages load images from the file beside them.
- **Needs internet:** six older pages load three.js from cdnjs and fonts from Google. The first six early sketches load React from unpkg.
- **The official look is Titanium × Ember** (red on graphite, silver and white), decided Dec 30, 2026. Copy colors from `titanium-ember`. The older pages use earlier colors, mostly blue, so use them for behavior and layout only.
- People, workouts, body numbers and routes are made up. Liquid Glass here is a web imitation. The app should use the phone's own controls.

## Current

| Folder | What it shows | Date | Look |
| --- | --- | --- | --- |
| [titanium-ember](titanium-ember/index.html) | The official look on the Today, Training, Community and Duo views, in light and dark. Copy colors from here. This is the file from Dec 30, 2026, 1:12 AM Pacific. A newer one may exist. | Dec 30, 2026 | Current |
| [rack-icon](rack-icon) | The Rack symbol in Ember red, black and white, as SVG and PNG. An icon study Tanner liked on Dec 30. The final logo is still open. | Dec 30, 2026 | Current colors, logo not final |
| [today-studies](today-studies/index.html) | Home and Workout tabs, the week plan, a full lift, setting the weight on a 3D bar, form, a run, and iPhone Duo. The best reference for lifting and logging. It adds weight to the bar the way 3d-kit does. This is the version from Dec 30, 2026, 1:45 AM Pacific. A newer one may exist. | Dec 30, 2026 | Superseded: older blue |
| [streak-studies](streak-studies/index.html) | The You tab with a streak card that opens Map, Bar, Climb and Balance. `first-version` holds the earlier five-screen version. | Dec 29, 2026 | Superseded: older blue |

## Earlier explorations

Useful for one idea each. Later decisions replaced parts of them.

| Folder | What it shows | Date | Look |
| --- | --- | --- | --- |
| [form-lab](form-lab/index.html) | One 3D human for the exercise library and the form review, with a working bar tracker and the math shown. | Dec 24, 2026 | Superseded |
| [home-and-social](home-and-social/index.html) | Three home screens, the friends feed, profile, settings and widgets. Its tabs were replaced on Dec 29 by Home, Workout, Feed, Coach and You. | Dec 24, 2026 | Superseded |
| [iphone-duo](iphone-duo/index.html) | A foldable iPhone Duo, with seven ideas for its positions. | Dec 24, 2026 | Superseded |
| [platform-native](platform-native/index.html) | Each phone's own buttons, menus, sheets and tabs, on iPhone and Android. Version 1 is iPhone first. | Dec 24, 2026 | Superseded |
| [design-systems](design-systems/index.html) | Five looks in light and dark. Platform was picked as the layout reference. | Dec 24, 2026 | Superseded |
| [color-studies](color-studies/index.html) | Six color themes side by side: Ember, Volt, Spruce, Mulberry, Titanium and Platform. Its orange Ember was replaced by Titanium × Ember. The other five themes are still planned. | Dec 30, 2026 | Ember superseded, other five planned |
| [logo-studies](logo-studies) | Six symbols (Original, Rack, Flex, Split, Chalk and Kick), alone and with the name in four letterings, as SVG. The final logo is still open. | Dec 30, 2026 | Study |
| [3d-kit](3d-kit/index.html) | Loading and unloading plates, dumbbells and kettlebells, and a pretend bar scan. Tanner named this the correct way to add weight (Dec 30). | Dec 22, 2026 | Interaction current, colors superseded |
| design-directions (not in this folder) | Ten directions, five blends and three weight logging designs. The page could not be opened when these copies were made, so there is no copy here. | Dec 21, 2026 | Superseded |

## Early sketches

Rough first ideas in [early-sketches](early-sketches), made Dec 11 to 15, 2026, before most decisions. Don't copy their look. `source` holds the React source for 01 to 06.

| File | What it shows |
| --- | --- |
| 01-logging-screen.html | One-tap set logging on the phone |
| 02-review-card.html | The form review card after a workout |
| 03-apple-watch.html | Set, rest and summary screens on the watch |
| 04-social.html | Feed, shorts and profile |
| 05-running.html | Live run, run review and the weekly plan |
| 06-architecture.html | An early idea of how the app is built |
| 07-icon-and-store-name-mockup.html | Home screen icons and store names from the Dec 15 shortlist |

## Where the pieces came from

- The 3D human comes from MakeHuman, which releases its models under CC0.
- The plates, bar and hill map are renders made for Ironmile.
- The large numbers use Archivo, under the SIL Open Font License. The license text is in [OFL.txt](OFL.txt).
- `today-studies` includes three.js 0.160.0 under the MIT License. See `today-studies/THREE-LICENSE.txt`.
- The exercise names searched in `form-lab` came from an outside list. Its source and license are not confirmed yet, so check them before using the list in the app.

These are copies of the original pages. One link was changed: in `design-systems`, the 3D bar buttons now open `../3d-kit/index.html` instead of a private page. When a prototype changes, replace its folder and update its row here.
