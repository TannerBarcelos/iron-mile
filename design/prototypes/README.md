# Ironmile prototype

One clickable web page that shows how Ironmile should look and work today. It is a design reference. None of this is app code, and nothing in the app should import it.

**Decisions live in Craft, not here.** Read the "Ironmile decision log" page first (Craft page id `42d50087-a0a0-7d8d-4810-1155166376f3`). It says what is decided, what is good for now and what is still open. Colors, type and theme rules are in the "Ironmile design doc" (`0a1071ce-68b5-e24f-c420-10c48b5b7484`). If the prototype and Craft disagree, go by Craft.

## Decided

A short copy of the design decisions this prototype shows, as of Dec 30, 2026.

- **Color:** Titanium × Ember is the default. Red on graphite, silver and white.
- **Themes:** Ember, Platform and Mulberry are free. Volt, Spruce and Titanium are locked. Each works in Light, Dark and System.
- **Tabs:** Home, Workout, Feed, Coach and You.
- **Equipment:** the exercise decides whether you see the bar and plates, dumbbells or kettlebells. There is no equipment switcher.
- **Home:** it asks how recovered you feel before it shows the readiness score.
- **Reordering:** you can reorder exercises in a lift and in a routine.
- **Timers:** a lift has a workout timer and a rest timer. The set itself isn't timed.
- **New top weight:** an alert when you lift more than ever before on an exercise. More reps don't count.
- **Likes:** liking a post adds a 10 lb plate to its bar.

## The look

The app should feel like a native iPhone app first, with our own touches on top. The exact sizes below are suggestions.

- **Type:** the phone's own font at Apple's text sizes. Weights, reps and headline numbers use Archivo 700. The heavier Archivo 900 is only for the lettering on the plates.
- **Spacing:** one left edge, 16 points in. Cards sit 8 apart and sections 24 apart. Rows are about 60 tall and main buttons 50.
- **3D:** only where you load plates or check your form, plus one small bar on Home.
- **Glass:** only on things that float, such as the tab bar, round buttons and menus.
- **Words over symbols:** buttons say what they do, so anyone can use the app.

## See it

![Home, logging a set and a run, in dark](screens/today-dark.jpg)
![The week, a form preview and the whole workout, in light](screens/workout-form-set.jpg)

The design doc in Craft shows the pictures in [screens](screens) too, so replace them when the look changes.

## Open it

Open [ironmile/index.html](ironmile/index.html) in a browser. There is nothing to build. Every screen has its own link, such as `index.html#load`.

| Screens | Link names | Status |
| --- | --- | --- |
| Home, Workout, Feed, Coach, You | `today` `workout` `feed` `coach` `you` | Tabs decided. The order of You is open |
| Log a set, whole workout | `load` `lift` | Good for now |
| Run | `trail` | Good for now |
| Form, exercise library, form review | `form` `library` `review` | Still being explored |
| Streak | `streak` | Good for now |
| Settings, with all six themes | `prefs` | Themes decided. How you unlock three of them is open |
| iPhone Duo, open | `duo` | Ideas liked. What ships first is open |

[rack-icon](rack-icon) holds the Rack symbol in Ember red, black and white, as SVG and PNG. Liked, but the final logo is still open.

## The files in `ironmile`

| File | What it does |
| --- | --- |
| `themes.js` | Every color, for all six themes in light and dark. It also recolors the pictures. **Take colors from here.** |
| `app.js`, `app.css` | The screens and how they behave |
| `bar3d.js` | The 3D bar you load by dragging plates |
| `bar-graphite.js` | Renders of the bar with graphite 45s, used by the default theme |
| `timers.js`, `timers.css` | The workout timer, rest mode and the new top weight screen, with its falling plates |
| `you.js` | The streak card and the four streak views. The streak rules are near the top |
| `form.html` | The 3D human, the exercise library and form review. Open it by itself to see the math |
| `pictures.js`, `bar-pictures.js` | Renders of the plates, bar, dumbbells, kettlebells, lifter and hill map |

## Good to know

- After each set, rest mode takes over: a countdown, buttons to add or take off 15 seconds, and Skip rest. You can't log the next set until the rest ends. The 90 seconds is a suggestion.
- To see the new top weight screen, log a front squat above 155 lb. The past bests and the "that's like lifting" weights are rough examples, not looked up.
- People, workouts, body numbers and routes are made up. The bar scan and the Coach chat are pretend. The weights are stand-ins until the Blender models are done.
- Liquid Glass here is a web imitation. The app should use the phone's own controls.
- Change this prototype in place. Don't add a second one beside it. Earlier designs are in the git history: the five separate pages at commit `355ffd1`, and the 3D kit and logo studies at `ce3a71d`.

## Where the pieces came from

- The 3D human comes from MakeHuman, which releases its models under CC0.
- The plates, bar and hill map are renders made for Ironmile.
- The weights and other large numbers use Archivo, under the SIL Open Font License. The license text is in [OFL.txt](OFL.txt).
- three.js 0.160.0 is under the MIT License. See [THREE-LICENSE.txt](ironmile/THREE-LICENSE.txt).
- The longer exercise list in the library comes from [free-exercise-db](https://github.com/yuhonas/free-exercise-db), which is in the public domain (Unlicense).
