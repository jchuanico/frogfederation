# Tank Dynamics

A turn-based artillery battle game for the Frog Federation, in the spirit of GunBound, in full 3D.
Six cartoon tanks take turns lobbing shells across landscapes you can blast to pieces. Angles, power,
gravity and wind decide every shot.

Play: https://frogfederation.ca/tank-dynamics/

## Design note
- **Core loop:** on your turn, drive (uses fuel), set your angle, hold to charge power, release to
  fire. Shells follow real ballistics: gravity 9.81 m/s² plus air drag relative to the wind
  (`a = g + k·(wind − v)`). Explosions carve craters, and tanks fall (fall damage) or sink.
- **Turn order:** GunBound-style *delay*. Every shot and every metre driven adds delay, and the
  tank with the least delay goes next, so big shots cost you tempo.
- **Tanks:** Froggo (all-rounder), Blaze (heavy hitter), Frostbite (freezes enemies' turns),
  Robo Rex (drills and orbital laser), Nova (wind-proof comet, black hole) and Bubbles (builds goo
  walls, bubble barrage). Each has Shot 1, Shot 2 and a **Super** that charges as you deal and
  take damage.
- **Campaign:** Professor Snapjaw wants to turn every pond into a parking lot. Five places, three battles
  each. The last battle of every place is a giant machine: Big Pinch (crab), Drillzilla (mole), Mega Mammoth,
  Boom Bot and Fort Snapjaw (turtle castle). Break the armour parts, then hit the glowing middle. A broken part
  takes its weapon with it. Three stars per battle: win, half your health left, few shots. One or two players.
- **Surprises** (campaign, vs computer, party; never in rated games): supply crates by parachute (health, super,
  shield, power shot), storms with lightning that marks its spot first, gales and calm.
- **Places:** Lily Pad Lagoon, Sunset Canyon, Frost Peaks, Neon Nights, Candy Clouds.
- **Modes:** Campaign, Vs Computer (Easy/Normal/Hard, 1v1, 2v2, 3-way), Local Party (2–4 players on one
  device, free-for-all or teams), Rated Match.
- **Win:** last team standing. From turn 26 it's Sudden Death: damage ×1.4 and the water rises (not in the campaign).

## Controls
| | Keyboard | Touch | Controller |
|---|---|---|---|
| Move | ← → (A D) | ◀ ▶ | left, right |
| Angle | ↑ ↓ (W S) | ▲ ▼ | up, down |
| Fire | hold Space, release | hold FIRE, release | A |
| Shots | 1 2 3 | shot buttons | X Y B |
| Whole map / pass / pause | Z, Q, Esc | Map, Pass, II | Back passes, Start pauses |
| Look around | drag, scroll | drag, pinch | |

## Accounts, rating and matchmaking
- Everyone plays as a **guest** (random id and fun name, editable) stored in the browser with
  `shared/ff-profile.js`: rating, favourite tank, campaign stars.
- **Rating:** Elo, start 1000, K = 32 against people. Rated games against the computer count at half K
  against its rating (Easy 800, Normal 1000, Hard 1250).
- **Matchmaking:** you're paired with the closest rating within ±100, a window that widens by 40
  per second of waiting. The computer is one press away the whole time.
- **Two devices:** the simulation is deterministic, so clients only exchange input changes
  (lockstep) and compare a state hash every turn.
  - On GitHub Pages, players find each other through `BroadcastChannel`, which only reaches other
    tabs of the same browser. The screen says so. Open two windows to try it.
  - For real internet play, host `tools/relay-server.js` (Node 18+, no dependencies), set
    `TD.RELAY_URL` in `js/net.js` and add the address to `connect-src` in `index.html`. The game never
    takes a relay from its web link, or a stranger's link could bring a player to a stranger's server.

## Code map
The rules never touch the page or the picture; the picture never changes the rules.

| File | What |
|---|---|
| `js/core.js` | constants, deterministic trig, seeded RNG, hashing, settings |
| `js/terrain.js` | destructible terrain bitmask + map recipes |
| `js/tanks.js`, `js/bosses.js` | tanks, machines and their weapons (tune here) |
| `js/campaign.js` | the fifteen battles, what is said, the stars |
| `js/game.js` | the battle simulation (turns, physics, weapons, damage, crates, weather, machine parts) |
| `js/ai.js` | computer players (search with real physics, then play via inputs) |
| `js/net.js` | Elo, transports, matchmaking, lockstep session |
| `js/audio.js` | songs, voices and menu sounds for `shared/ff-audio.js` |
| `js/sound.js` | bangs, roars, wind and rain, from where they happen |
| `js/work.js` | models and sounds worked out by helpers (Web Workers) |
| `js/ground.js` | turns the terrain into a hillside with a cut face; redoes only the pieces that changed |
| `js/places.js` | light, colours, plants, far hills and houses of the five places |
| `js/models.js`, `js/machines.js` | the tanks with their drivers and faces, shells, crates, the five machines |
| `js/world.js` | one battle in 3D: camera, movement, effects, weather |
| `js/hud.js` | everything flat over the picture |
| `js/main.js` | screens, buttons, the clock, `TD.debug` for tests |
| `tools/playtest.js` | every tank against every tank (`--check` for CI) |
| `tools/campaign.js` | plays the whole campaign (`--check` for CI) |
| `tools/relay-server.js` | WebSocket relay for internet matchmaking |

**The 3D engine is War of the Warts'**: `core, sculpt, build, rigs, shaders, gl, fx, dsp` are loaded from
`../war-of-the-warts/js/`. If you change one of those files, run the tests of both games.

`art/` holds small pictures for the menus, taken from the game itself: portraits of the tanks and machines on a clear
background, one picture of each place, and `og.jpg` for links.

## Tests
```
node tank-dynamics/tests/run.js            # rules: physics vs formulas, weapons, AI, netcode, relay, crates, machines...
node tank-dynamics/tests/browser.js        # the real page: every screen, drawing, phone, two tabs (1/3 to 3/3: one part)
node tank-dynamics/tools/playtest.js       # balance report (every tank vs every tank on every map)
node tank-dynamics/tools/campaign.js       # can every campaign battle be won, and how hard is it
```
CI runs all four (`.github/workflows/tank-dynamics-tests.yml`).

Handy while working: `?auto=2-2` starts battle 3 of place 3 (add `&tank=nova`, and `&film` for the entrance), `?auto=cpu` a quick
battle, `?fx=0..3&detail=full` fixes the detail, `?speed=4` hurries.

All art is made in code and all music and sound is synthesized. Everything is original.
