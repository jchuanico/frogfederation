# War of the Warts

A ride-along arcade shooter. Monster frogs from a drying swamp planet, the Murk, invade Ontario.
Play it at https://frogfederation.ca/war-of-the-warts/, or serve the repo root and open `/war-of-the-warts/`.

## Design note
- **Pitch:** you are a folded-paper frog with very good aim. Hop on, hold on, and stop the invasion.
- **Loop:** the ride moves by itself. Aim, fire, raise your bubble when something is about to hit, and shoot what glows.
- **What makes it more than aiming:** a second press on Reload at the right moment loads at once and makes shots
  stronger. A bubble raised at the last moment sends the shot back. Pops in a row multiply points. Fury slows the
  monsters down and needs no ammo.
- **Stars:** three for each mission: win, win without a continue, and reach the points target. There are 15.
- **Levels:** Tadpole, Frog and Bullfrog. Each continue makes the monsters hit a little softer.
- **Players:** one, or two on the same screen who share their health.
- **Look:** monsters in wet clay, you in paper. Slime and pops, no blood.
- **Left out:** online play, buying things, walking around freely.

Everything here is our own: story, monsters, places, pictures, music and sounds are all made by the code in this folder.

## Missions
| Mission | Place | You ride | Boss |
|---|---|---|---|
| First Night | Peterborough | on foot, down George Street to Little Lake | Old Gulper |
| The Chase | Highway 401 | the back of a truck, facing backwards | Rumblehop |
| Tower Under Attack | Toronto | a paper plane, around the CN Tower | Skytongue |
| The Thunder Gate | Niagara Falls | a boat, up to the falls | Triple Croak |
| The Mother Pond | inside the mothership | on foot, to the throne | Emperor Wart |

**Monsters:** Nibbler (leaps and bites), Spitter, Shellback (break its shield first), Skeeter (flies), Licker (nearly
see-through, shoot its tongue), Bloater (blows up its friends), Bogbrute (throws cars), Podfly (drops more frogs).
**Guns:** Ribbit rifle (always there), Fly swatter, Zap tongue, Lily launcher (from supply flies).

## Controls
| | Mouse | Keyboard | Controller | Phone |
|---|---|---|---|---|
| Aim | move | arrows or WASD | stick | slide a thumb anywhere |
| Fire | left button | Space | A or right trigger | hold Fire (it can slide too) |
| Bubble | right button | Shift, E or Q | left trigger | Bubble |
| Reload | R | R | X | Reload |
| Bomb | G or middle button | G or B | B | Bomb |
| Fury | F | F | Y | Fury |

Esc or P pauses. With two players, the second uses the keyboard or a controller.

## Files
| File | What it does |
|---|---|
| `js/core.js` | maths that gives the same answer in every browser, settings, how much detail to draw |
| `js/rigs.js`, `js/kinds.js` | skeletons, and every monster and gun as data. The places you can hit are on the skeleton, so hits match the picture |
| `js/game.js` | the rules, 60 steps a second: ride, shooting, bubble, health, points, waves |
| `js/minds.js` | how each monster and boss fights |
| `js/missions.js` | routes, waves, radio lines, the ending |
| `js/bot.js` | a computer player that only uses the buttons |
| `js/sculpt.js`, `js/bodies.js` | digital clay: monsters are modelled as soft shapes and turned into a skin with wrinkles and warts |
| `js/gl.js`, `js/shaders.js` | the renderer (WebGL 2): sun and lamps, shadows, wet reflections, fog, glow, blur, film colours. Four levels of detail |
| `js/build.js`, `js/places.js`, `js/arms.js` | streets, towers, falls, ship; guns, hands and rides |
| `js/fx.js`, `js/stage.js` | sparks, smoke, slime; draws the game and shows what happens |
| `js/dsp.js`, `js/sound.js` | about 60 sounds made sample by sample, echoes for each place, eight songs |
| `js/work.js` | makes monsters and sounds in helpers beside the page |
| `js/hud.js`, `js/input.js`, `js/main.js` | what is on the screen, buttons, menus and the clock |

The rules (`core` to `bot`) never touch the page, use no real clock and no real chance, and pass out events. Pictures
and sound only listen.

## Changing things
- **A new wave or line:** edit `js/missions.js`, then run the play-test.
- **Harder or easier:** `LEVELS` in `js/core.js`, `hp` in `js/kinds.js`, `par` in `js/missions.js` for the third star.
- **A new monster:** skeleton in `rigs.js`, data in `kinds.js`, mind in `minds.js`, body in `bodies.js`, and a test.
- **Radio names** are the nicknames of members. Change them in `js/missions.js` and their faces in `js/hud.js`.
- `?detail=full` keeps the top picture however slow it is, `?fx=0` to `?fx=3` picks a level.
- In the browser console, `WW.debug.start('thunder-gate')` starts any mission.

## Tests
```
node war-of-the-warts/tests/run.js              rules, monsters, bosses, sounds, songs
node war-of-the-warts/tests/browser.js          the real page (add 1/4 to 4/4 for one part)
node war-of-the-warts/tools/playtest.js --check a child, a regular player and an expert play every mission
node war-of-the-warts/tools/loudness.js         loudness of the songs
```
