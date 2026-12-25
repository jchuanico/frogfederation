# Hop Ontario

A road-and-river hopping game set in real Ontario places. Play it at
https://frogfederation.ca/hop-ontario/, or serve the repo root and open `/hop-ontario/`.

## Design note
- **Pitch:** get one small frog across Peterborough, Whitby, Toronto and Ottawa, past the landmarks people there know.
- **Loop:** hop up the map one square at a time. Dodge what drives, ride what floats, land on a lily pad.
- **Stars:** each stage has three: get home, catch all 3 golden flies, beat the target time.
- **Frogs:** 5 per try, with checkpoints. Stars unlock the Soldier (8), Tank (16), Golden (30), Raccoon (42) and Guard (54) frogs. There are 60 stars.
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
| Toronto | Kensington Market | Raccoons sit, wiggle, then dash |
| | Union Station | Hop through the open doors of a stopped train |
| | Toronto Islands | Ferries that sail back and forth between docks |
| | Casa Loma | Walls with no gate, and secret doors under them |
| | The CN Tower | Glass elevators, moving platforms and gusts of wind |
| Ottawa | Dows Lake Tulips | Pedal boats that you steer |
| | Rideau Canal Locks | Walk on the lock gates before they swing open |
| | Rideau Canal Skateway | Ice: you slide until something stops you |
| | Maman the Spider | A shadow warns you before each giant foot |
| | Parliament Hill | Guards march, halt and march back |

The buildings are cartoons, not models. The names, dates and facts on the stage cards were looked up, but
the look of the buildings is made up in places. The real Maman does not walk, and nobody rides a
moving platform on the outside of the CN Tower.

## The trips on the map
Between two stages the frog travels on a paper map: from landmark to landmark inside a city, or from city to
city. The camera follows, the route fills in, the next landmark folds up like a pop-up book, and a new city
gets a passport stamp. "Next stage" always plays a trip. "Hop in" plays one only when the frog was last in
another city. "Hop it again" never does. Any key or tap skips it.

- `js/map.js` plans a trip: the ride, the route, the timing and what the land looks like (no drawing, tested in Node).
- `js/map-data.js` is the whole world: coasts, borders, lakes and rivers from Natural Earth (public domain). It has
  more detail near our own cities. `tools/make-map.js` makes it.
- `js/travel.js` builds the paper map, the small landmarks (cut out of the big ones) and the camera.
- Try one from the browser console: `HO.debug.trip('cn-tower', 'dows-lake')`.

The frog's ride comes from `by` in `js/stages.js`. Without it the distance decides: hop, bus, train, or paper plane
for anything far or over the sea. The distance shown is in a straight line.

## How it works
- `js/core.js`, `stages.js`, `game.js`: the rules. 60 steps a second, no drawing, same buttons give the same game.
- `js/bot.js`: `solve()` finds a perfect run (tests, `HO.debug.autopilot()`); `Casual` plays like a so-so person.
- `js/build.js`: makes shapes with rounded edges, and says what each colour is made of (brick, copper, paper, car paint).
- `js/gl.js`: a small WebGL 2 renderer: sun, soft shadows, surfaces, water, sky, signs, particles, glow.
- `js/models.js`, `models-cities.js`: every model is built in code (the second file is Toronto and Ottawa).
- `js/world.js`: places the models, moves the camera and does weather.
- `js/audio.js`: the songs and effects, played by `shared/ff-audio.js`. `js/main.js`: screens and controls.

It fills the whole window, tall or wide, instead of the usual 1280×720 box, because it is played on phones held upright.
On a slow computer it lowers the picture detail by itself: first the contact shadows and water mirrors
(`gfx.fx` 2 to 1), then the number of dots, then the glow (`fx` 0), then the shadows. `HO.Detail` in
`js/core.js` decides, and the rule tests check it. One long frame never counts: that is a stage loading.
Without a graphics chip the game starts at the simplest level: the `PLAIN` shaders in `js/gl.js` and models
without rounded edges, about a fifth of the work. Add `?detail=full` to the address to see everything anyway.

## Add a stage or a city
1. Add rows to `HO.STAGES` in `js/stages.js` (the top of that file explains them), with the real place in `at`.
   A new city also needs a `HO.CITIES` line, and it can be anywhere in the world. Then run `tools/make-map.js`
   (its first lines say what to download), so that the map is detailed around it. For rivers and streets on the
   map inside the city, add it to `TOWN` in `js/map.js`.
2. Add its building to `landmarks` in `js/models-cities.js`, under the same id, and a song in `js/audio.js`.
   If its small copy on the map looks wrong, add it to `CUT` in `js/travel.js`.
3. Run the tests. They prove that the stage can be finished with three stars at every speed.

## Tests
```
node hop-ontario/tests/run.js              # rules, and a perfect run of every stage at every speed
node hop-ontario/tests/browser.js          # the real page (needs playwright)
node hop-ontario/tools/playtest.js --check # is any stage too hard, or its target time unfair?
node hop-ontario/tools/loudness.js         # loudness of each song, after changing the music
```
