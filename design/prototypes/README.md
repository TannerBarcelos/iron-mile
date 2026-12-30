# Ironmile prototypes

Clickable web pages that show how Ironmile should look and work today. They are design references. None of this is app code, and nothing in the app should import it.

**Decisions live in Craft, not here.** Read the "Ironmile design log" page first (Craft page id `42d50087-a0a0-7d8d-4810-1155166376f3`). It says what is decided, what is good for now and what is still open. Colors, type and theme rules are on "Ironmile design language and UI framework" (`0a1071ce-68b5-e24f-c420-10c48b5b7484`). If a prototype and Craft disagree, go by Craft.

## Decided

A short copy of the design decisions these pages show, as of Dec 30, 2026.

- **Color:** Titanium × Ember is the default. Red on graphite, silver and white.
- **Themes:** Ember, Platform and Mulberry are free. Volt, Spruce and Titanium are locked. Each works in Light, Dark and System.
- **Tabs:** Home, Workout, Feed, Coach and You.
- **Equipment:** the exercise decides whether you see the bar and plates, dumbbells or kettlebells. There is no equipment switcher.
- **Home:** it asks how recovered you feel before it shows the readiness score.
- **Reordering:** you can reorder exercises in a lift and in a routine.
- **Likes:** liking a post adds a 10 lb plate to its bar.

## Prototypes

Only current work is kept here. Where two pages overlap, `titanium-ember` wins.

| Folder | What to use it for | Status |
| --- | --- | --- |
| [titanium-ember](titanium-ember/index.html) | **Start here.** The official look, and how to log a set: the week, the day's routine, then a strip of done, current and next sets with weight and rep controls. Slide plates all the way onto the bar, or swipe dumbbells and kettlebells. Also shows Today, Run, Form, Feed, Coach, You and iPhone Duo. | Official look |
| [color-studies](color-studies/index.html) | All six day-one themes side by side on the same screens. | Themes decided |
| [today-studies](today-studies/index.html) | Home, planning the week, saved routines, reordering exercises, and a full lift and run. | Behavior is good for now. Still in the older blue |
| [streak-studies](streak-studies/index.html) | The streak card on You, which opens Map, Bar, Climb and Balance. | Behavior is good for now. Still in the older blue |
| [form-lab](form-lab/index.html) | One 3D human for the exercise library and the form review, with a working bar tracker and the math shown. | Still being explored, in older colors |
| [rack-icon](rack-icon) | The Rack symbol in Ember red, black and white, as SVG and PNG. | Liked. The final logo is still open |

## Good to know

- Open a folder's `index.html` in a browser. Keep the files in a folder together, because some pages load images from the file beside them. `form-lab` needs internet.
- People, workouts, body numbers and routes are made up. The bar scan is pretend. The weights are stand-ins until the Blender models are done.
- Liquid Glass here is a web imitation. The app should use the phone's own controls.
- When a prototype changes, replace its folder and update its row here. When one is replaced for good, delete it. Older explorations, such as the 3D kit and the logo studies, are in the git history at commit `ce3a71d`.

## Where the pieces came from

- The 3D human comes from MakeHuman, which releases its models under CC0.
- The plates, bar and hill map are renders made for Ironmile.
- The large numbers use Archivo, under the SIL Open Font License. The license text is in [OFL.txt](OFL.txt).
- `today-studies` includes three.js 0.160.0 under the MIT License. See `today-studies/THREE-LICENSE.txt`.
- The exercise names searched in `form-lab` came from an outside list. Its source and license are not confirmed yet, so check them before using the list in the app.
