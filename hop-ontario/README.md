# Hop Ontario

A road-and-river hopping game set in real Ontario places. Play it at
https://frogfederation.ca/hop-ontario/, or serve the repo root and open `/hop-ontario/`.

## Design note
- **Pitch:** get one small frog across Peterborough and Whitby, past the landmarks people there know.
- **Loop:** hop up the map one square at a time. Dodge what drives, ride what floats, land on a lily pad.
- **Stars:** each stage has three: get home, catch all 3 golden flies, beat the target time.
- **Frogs:** 5 per try, with checkpoints. Stars unlock the Soldier (8), Tank (16) and Golden (30) frogs.
- **Speeds:** Easy (0.75), Normal (1) and Fast (1.25), in Settings.
- **Controls:** arrow keys or WASD. On a phone, tap to hop forward and swipe for other ways, or turn on arrow buttons. Esc or P pauses.
- **Left out:** playing against others, online scores.

## Stages
| City | Stage | Its trick |
|---|---|---|
| Peterborough | Market Hall | When the clock strikes, all traffic stops |
| | Riverview Park & Zoo | The little train |
| | Hunter Street Bridge | Every log goes down the river |
| | Little Lake | The fountain throws you over five rows |
| | The Lift Lock | Two chambers that balance. Ride one up |
| Whitby | Four Corners | Traffic lights, in the snow |
| | Trafalgar Castle | Hedges, giant soccer balls, mowers |
| | The 401 & GO Station | Six fast lanes, then trains |
| | Lynde Shores | Sinking lily pads and a hungry heron |
| | Harbour Light | Big waves over the stones, at night |

The buildings are cartoons, not models. The names, dates and facts on the stage cards were looked up, but
the look of the castle, station, lock towers, museum, zoo animals and lighthouse is made up in places.

## How it works
- `js/core.js`, `stages.js`, `game.js`: the rules. 60 steps a second, no drawing, same buttons give the same game.
- `js/bot.js`: `solve()` finds a perfect run (tests, `HO.debug.autopilot()`); `Casual` plays like a so-so person.
- `js/gl.js`: a small WebGL 2 renderer (flat-shaded paper, sun shadows, water, fog, signs, particles).
- `js/models.js`, `world.js`: every model is built in code; `world.js` places them, moves the camera and does weather.
- `js/audio.js`: the songs and effects, played by `shared/ff-audio.js`. `js/main.js`: screens and controls.

It fills the whole window, tall or wide, instead of the usual 1280×720 box, because it is played on phones held upright.
On a slow computer it lowers the picture detail by itself, then drops the shadows.

## Add a stage or a city
1. Add rows to `HO.STAGES` in `js/stages.js` (the top of that file explains them). A new city also needs a `HO.CITIES` line.
2. Add its building to `landmarks` in `js/models.js`, under the same id.
3. Run the tests. They prove that the stage can be finished with three stars at every speed.

## Tests
```
node hop-ontario/tests/run.js              # rules, and a perfect run of every stage at every speed
node hop-ontario/tests/browser.js          # the real page (needs playwright)
node hop-ontario/tools/playtest.js --check # is any stage too hard, or its target time unfair?
node hop-ontario/tools/loudness.js         # loudness of each song, after changing the music
```
